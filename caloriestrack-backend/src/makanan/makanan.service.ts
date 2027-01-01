import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMakananDto } from './dto/create-makanan.dto';
import { UpdateMakananDto } from './dto/update-makanan.dto';
import { Makanan, WaktuMakan } from './entities/makanan.entity';

export interface FilterMakananQuery {
  waktuMakan?: string;
  sehat?: boolean;
  cari?: string;
}

@Injectable()
export class MakananService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createMakananDto: CreateMakananDto): Promise<Makanan> {
    const tanggal =
      createMakananDto.tanggal ?? new Date().toISOString().slice(0, 10);
    const namaBersih = createMakananDto.nama.trim();

    const totalMakro =
      createMakananDto.protein + createMakananDto.karbo + createMakananDto.lemak;
    if (createMakananDto.kalori === 0 && totalMakro > 0) {
      throw new BadRequestException(
        'Kalori tidak boleh 0 jika protein, karbohidrat, atau lemak lebih dari 0 gram.',
      );
    }

    const sudahAda = await this.prisma.makanan.findFirst({
      where: {
        nama: { equals: namaBersih, mode: 'insensitive' },
        waktuMakan: createMakananDto.waktuMakan,
        tanggal,
      },
    });
    if (sudahAda) {
      throw new ConflictException(
        `Makanan "${namaBersih}" untuk ${createMakananDto.waktuMakan} pada ${tanggal} sudah tercatat.`,
      );
    }

    const hasil = await this.prisma.makanan.create({
      data: {
        nama: namaBersih,
        kalori: createMakananDto.kalori,
        protein: createMakananDto.protein,
        karbo: createMakananDto.karbo,
        lemak: createMakananDto.lemak,
        waktuMakan: createMakananDto.waktuMakan,
        tanggal,
        sehat: createMakananDto.sehat ?? true,
      },
    });

    return this.keEntity(hasil);
  }

  async findAll(): Promise<Makanan[]> {
    const daftar = await this.prisma.makanan.findMany({
      orderBy: { id: 'desc' },
    });
    return daftar.map((item) => this.keEntity(item));
  }

  async findOne(id: number): Promise<Makanan> {
    const makanan = await this.prisma.makanan.findUnique({
      where: { id },
    });
    if (!makanan) {
      throw new NotFoundException(`Makanan dengan ID ${id} tidak ditemukan.`);
    }
    return this.keEntity(makanan);
  }

  async update(
    id: number,
    updateMakananDto: UpdateMakananDto,
  ): Promise<Makanan> {
    const dataLama = await this.findOne(id);

    const namaBaru =
      updateMakananDto.nama !== undefined
        ? updateMakananDto.nama.trim()
        : dataLama.nama;
    const kaloriBaru = updateMakananDto.kalori ?? dataLama.kalori;
    const proteinBaru = updateMakananDto.protein ?? dataLama.protein;
    const karboBaru = updateMakananDto.karbo ?? dataLama.karbo;
    const lemakBaru = updateMakananDto.lemak ?? dataLama.lemak;
    const waktuMakanBaru = updateMakananDto.waktuMakan ?? dataLama.waktuMakan;
    const tanggalBaru = updateMakananDto.tanggal ?? dataLama.tanggal;
    const sehatBaru = updateMakananDto.sehat ?? dataLama.sehat;

    const totalMakro = proteinBaru + karboBaru + lemakBaru;
    if (kaloriBaru === 0 && totalMakro > 0) {
      throw new BadRequestException(
        'Kalori tidak boleh 0 jika protein, karbohidrat, atau lemak lebih dari 0 gram.',
      );
    }

    const duplikat = await this.prisma.makanan.findFirst({
      where: {
        id: { not: id },
        nama: { equals: namaBaru, mode: 'insensitive' },
        waktuMakan: waktuMakanBaru,
        tanggal: tanggalBaru,
      },
    });
    if (duplikat) {
      throw new ConflictException(
        `Makanan "${namaBaru}" untuk ${waktuMakanBaru} pada ${tanggalBaru} sudah ada.`,
      );
    }

    const diperbarui = await this.prisma.makanan.update({
      where: { id },
      data: {
        nama: namaBaru,
        kalori: kaloriBaru,
        protein: proteinBaru,
        karbo: karboBaru,
        lemak: lemakBaru,
        waktuMakan: waktuMakanBaru,
        tanggal: tanggalBaru,
        sehat: sehatBaru,
      },
    });

    return this.keEntity(diperbarui);
  }

  async remove(id: number): Promise<{ message: string; deleted: Makanan }> {
    await this.findOne(id);
    const deleted = await this.prisma.makanan.delete({
      where: { id },
    });
    const entity = this.keEntity(deleted);
    return {
      message: `Makanan "${entity.nama}" berhasil dihapus.`,
      deleted: entity,
    };
  }

  async getStatistik() {
    const [totalCatatan, totalMenuSehat, agregasi, perWaktuMakan] =
      await Promise.all([
        this.prisma.makanan.count(),
        this.prisma.makanan.count({ where: { sehat: true } }),
        this.prisma.makanan.aggregate({
          _sum: { kalori: true, protein: true, karbo: true, lemak: true },
          _avg: { kalori: true },
        }),
        this.prisma.makanan.groupBy({
          by: ['waktuMakan'],
          _count: { id: true },
          _sum: { kalori: true },
        }),
      ]);

    return {
      totalCatatan,
      totalMenuSehat,
      totalKalori: agregasi._sum.kalori ?? 0,
      rataRataKalori: Math.round(agregasi._avg.kalori ?? 0),
      totalMakro: {
        protein: Number((agregasi._sum.protein ?? 0).toFixed(1)),
        karbo: Number((agregasi._sum.karbo ?? 0).toFixed(1)),
        lemak: Number((agregasi._sum.lemak ?? 0).toFixed(1)),
      },
      perWaktuMakan: perWaktuMakan.map((grup) => ({
        waktuMakan: grup.waktuMakan,
        jumlah: grup._count.id,
        totalKalori: grup._sum.kalori ?? 0,
      })),
    };
  }

  /** Query lanjutan Prisma (Poin 6): filter dinamis menggunakan klausul `where`. */
  async filter(query: FilterMakananQuery): Promise<Makanan[]> {
    const where: Prisma.MakananWhereInput = {};

    if (query.waktuMakan) {
      where.waktuMakan = query.waktuMakan;
    }
    if (query.sehat !== undefined) {
      where.sehat = query.sehat;
    }
    if (query.cari && query.cari.trim().length > 0) {
      where.nama = { contains: query.cari.trim(), mode: 'insensitive' };
    }

    const hasil = await this.prisma.makanan.findMany({
      where,
      orderBy: { id: 'desc' },
    });
    return hasil.map((item) => this.keEntity(item));
  }

  private keEntity(record: {
    id: number;
    nama: string;
    kalori: number;
    protein: number;
    karbo: number;
    lemak: number;
    waktuMakan: string;
    tanggal: string;
    sehat: boolean;
  }): Makanan {
    return {
      id: record.id,
      nama: record.nama,
      kalori: record.kalori,
      protein: record.protein,
      karbo: record.karbo,
      lemak: record.lemak,
      waktuMakan: record.waktuMakan as WaktuMakan,
      tanggal: record.tanggal,
      sehat: record.sehat,
    };
  }
}
