import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateMakananDto } from './dto/create-makanan.dto';
import { UpdateMakananDto } from './dto/update-makanan.dto';
import { Makanan } from './entities/makanan.entity';

@Injectable()
export class MakananService {
  private nextId = 5;

  private daftarMakanan: Makanan[] = [
    {
      id: 1,
      nama: 'Oatmeal dengan Pisang',
      kalori: 320,
      protein: 11,
      karbo: 58,
      lemak: 6,
      waktuMakan: 'Sarapan',
      tanggal: '2026-12-30',
      sehat: true,
    },
    {
      id: 2,
      nama: 'Dada Ayam Bakar',
      kalori: 285,
      protein: 42,
      karbo: 2,
      lemak: 11,
      waktuMakan: 'Makan Siang',
      tanggal: '2026-12-30',
      sehat: true,
    },
    {
      id: 3,
      nama: 'Nasi Merah',
      kalori: 218,
      protein: 5,
      karbo: 46,
      lemak: 2,
      waktuMakan: 'Makan Siang',
      tanggal: '2026-12-30',
      sehat: true,
    },
    {
      id: 4,
      nama: 'Tempe Goreng',
      kalori: 190,
      protein: 12,
      karbo: 9,
      lemak: 12,
      waktuMakan: 'Makan Malam',
      tanggal: '2026-12-30',
      sehat: false,
    },
  ];

  create(createMakananDto: CreateMakananDto): Makanan {
    const tanggal =
      createMakananDto.tanggal ?? new Date().toISOString().slice(0, 10);
    const namaBersih = createMakananDto.nama.trim();

    // Skenario Error 1: BadRequestException saat logika kalori & makronutrisi tidak masuk akal
    const totalMakro =
      createMakananDto.protein + createMakananDto.karbo + createMakananDto.lemak;
    if (createMakananDto.kalori === 0 && totalMakro > 0) {
      throw new BadRequestException(
        'Kalori tidak boleh 0 jika protein, karbohidrat, atau lemak lebih dari 0 gram.',
      );
    }

    // Skenario Error 2: ConflictException saat makanan duplikat pada waktu makan & tanggal yang sama
    const sudahAda = this.daftarMakanan.some(
      (item) =>
        item.nama.toLowerCase() === namaBersih.toLowerCase() &&
        item.waktuMakan === createMakananDto.waktuMakan &&
        item.tanggal === tanggal,
    );
    if (sudahAda) {
      throw new ConflictException(
        `Makanan "${namaBersih}" untuk ${createMakananDto.waktuMakan} pada ${tanggal} sudah tercatat.`,
      );
    }

    const makananBaru: Makanan = {
      id: this.nextId++,
      nama: namaBersih,
      kalori: createMakananDto.kalori,
      protein: createMakananDto.protein,
      karbo: createMakananDto.karbo,
      lemak: createMakananDto.lemak,
      waktuMakan: createMakananDto.waktuMakan,
      tanggal,
      sehat: createMakananDto.sehat ?? true,
    };

    this.daftarMakanan.unshift(makananBaru);
    return makananBaru;
  }

  findAll(): Makanan[] {
    return this.daftarMakanan;
  }

  findOne(id: number): Makanan {
    const makanan = this.daftarMakanan.find((item) => item.id === id);
    // Skenario Error 3: NotFoundException saat ID tidak ditemukan
    if (!makanan) {
      throw new NotFoundException(`Makanan dengan ID ${id} tidak ditemukan.`);
    }
    return makanan;
  }

  update(id: number, updateMakananDto: UpdateMakananDto): Makanan {
    const index = this.daftarMakanan.findIndex((item) => item.id === id);
    if (index === -1) {
      throw new NotFoundException(`Makanan dengan ID ${id} tidak ditemukan.`);
    }

    const dataLama = this.daftarMakanan[index];
    const dataBaru: Makanan = {
      id: dataLama.id,
      nama:
        updateMakananDto.nama !== undefined
          ? updateMakananDto.nama.trim()
          : dataLama.nama,
      kalori: updateMakananDto.kalori ?? dataLama.kalori,
      protein: updateMakananDto.protein ?? dataLama.protein,
      karbo: updateMakananDto.karbo ?? dataLama.karbo,
      lemak: updateMakananDto.lemak ?? dataLama.lemak,
      waktuMakan: updateMakananDto.waktuMakan ?? dataLama.waktuMakan,
      tanggal: updateMakananDto.tanggal ?? dataLama.tanggal,
      sehat: updateMakananDto.sehat ?? dataLama.sehat,
    };

    const totalMakro = dataBaru.protein + dataBaru.karbo + dataBaru.lemak;
    if (dataBaru.kalori === 0 && totalMakro > 0) {
      throw new BadRequestException(
        'Kalori tidak boleh 0 jika protein, karbohidrat, atau lemak lebih dari 0 gram.',
      );
    }

    const duplikat = this.daftarMakanan.some(
      (item) =>
        item.id !== id &&
        item.nama.toLowerCase() === dataBaru.nama.toLowerCase() &&
        item.waktuMakan === dataBaru.waktuMakan &&
        item.tanggal === dataBaru.tanggal,
    );
    if (duplikat) {
      throw new ConflictException(
        `Makanan "${dataBaru.nama}" untuk ${dataBaru.waktuMakan} pada ${dataBaru.tanggal} sudah ada.`,
      );
    }

    this.daftarMakanan[index] = dataBaru;
    return dataBaru;
  }

  remove(id: number): { message: string; deleted: Makanan } {
    const index = this.daftarMakanan.findIndex((item) => item.id === id);
    if (index === -1) {
      throw new NotFoundException(`Makanan dengan ID ${id} tidak ditemukan.`);
    }

    const [deleted] = this.daftarMakanan.splice(index, 1);
    return {
      message: `Makanan "${deleted.nama}" berhasil dihapus.`,
      deleted,
    };
  }
}
