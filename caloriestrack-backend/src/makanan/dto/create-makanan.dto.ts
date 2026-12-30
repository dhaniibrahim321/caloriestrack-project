import {
  IsBoolean,
  IsDateString,
  IsIn,
  IsNumber,
  IsOptional,
  IsString,
  Max,
  Min,
  MinLength,
} from 'class-validator';
import type { WaktuMakan } from '../entities/makanan.entity';

export const DAFTAR_WAKTU_MAKAN: WaktuMakan[] = [
  'Sarapan',
  'Makan Siang',
  'Makan Malam',
  'Camilan',
];

export class CreateMakananDto {
  @IsString({ message: 'Nama makanan harus berupa teks.' })
  @MinLength(2, { message: 'Nama makanan minimal 2 karakter.' })
  nama: string;

  @IsNumber({}, { message: 'Kalori harus berupa angka.' })
  @Min(0, { message: 'Kalori tidak boleh negatif.' })
  @Max(5000, { message: 'Kalori per porsi maksimal 5000 kcal.' })
  kalori: number;

  @IsNumber({}, { message: 'Protein harus berupa angka.' })
  @Min(0, { message: 'Protein tidak boleh negatif.' })
  protein: number;

  @IsNumber({}, { message: 'Karbohidrat harus berupa angka.' })
  @Min(0, { message: 'Karbohidrat tidak boleh negatif.' })
  karbo: number;

  @IsNumber({}, { message: 'Lemak harus berupa angka.' })
  @Min(0, { message: 'Lemak tidak boleh negatif.' })
  lemak: number;

  @IsString({ message: 'Waktu makan harus berupa teks.' })
  @IsIn(DAFTAR_WAKTU_MAKAN, {
    message:
      'Waktu makan harus salah satu dari: Sarapan, Makan Siang, Makan Malam, atau Camilan.',
  })
  waktuMakan: WaktuMakan;

  @IsOptional()
  @IsDateString({}, { message: 'Format tanggal harus valid (YYYY-MM-DD).' })
  tanggal?: string;

  @IsOptional()
  @IsBoolean({ message: 'Field sehat harus berupa boolean (true/false).' })
  sehat?: boolean;
}
