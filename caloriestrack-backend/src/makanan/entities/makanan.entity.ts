export type WaktuMakan = 'Sarapan' | 'Makan Siang' | 'Makan Malam' | 'Camilan';

export class Makanan {
  id: number;
  nama: string;
  kalori: number;
  protein: number;
  karbo: number;
  lemak: number;
  waktuMakan: WaktuMakan;
  tanggal: string;
  sehat: boolean;
}
