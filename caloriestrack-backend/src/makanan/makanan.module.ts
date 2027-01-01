import { Module } from '@nestjs/common';
import { MakananStatistikController } from './makanan-statistik.controller';
import { MakananController } from './makanan.controller';
import { MakananService } from './makanan.service';

@Module({
  // MakananStatistikController didaftarkan lebih dulu agar route /makanan/statistik
  // tidak tertangkap oleh parameter :id milik MakananController
  controllers: [MakananStatistikController, MakananController],
  providers: [MakananService],
})
export class MakananModule {}
