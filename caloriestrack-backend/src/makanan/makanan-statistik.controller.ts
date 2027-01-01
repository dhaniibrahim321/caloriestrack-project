import { Controller, Get, Query } from '@nestjs/common';
import { MakananService } from './makanan.service';

/**
 * Controller terpisah untuk endpoint query lanjutan Prisma (Poin 6 Bab 10),
 * sehingga kode MakananController (5 endpoint CRUD Bab 9) tetap 100% tidak berubah.
 */
@Controller('makanan/statistik')
export class MakananStatistikController {
  constructor(private readonly makananService: MakananService) {}

  @Get()
  getStatistik() {
    return this.makananService.getStatistik();
  }

  @Get('filter')
  filter(
    @Query('waktuMakan') waktuMakan?: string,
    @Query('sehat') sehat?: string,
    @Query('cari') cari?: string,
  ) {
    const filterSehat =
      sehat === 'true' ? true : sehat === 'false' ? false : undefined;

    return this.makananService.filter({
      waktuMakan,
      sehat: filterSehat,
      cari,
    });
  }
}
