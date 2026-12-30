/**
 * Layer Domain: definisi entitas Makanan, pilihan waktu makan, dan target harian.
 *
 * Struktur objek makanan (selaras dengan Entity Makanan di NestJS backend):
 * {
 *   id:         number           -> pengenal unik (dipakai sebagai `key` saat render)
 *   nama:       string           -> nama makanan
 *   kalori:     number           -> kcal
 *   protein:    number           -> gram
 *   karbo:      number           -> gram
 *   lemak:      number           -> gram
 *   waktuMakan: string           -> 'Sarapan' | 'Makan Siang' | 'Makan Malam' | 'Camilan'
 *   tanggal:    string           -> tanggal ISO (YYYY-MM-DD)
 *   sehat:      boolean          -> penanda menu sehat / minim proses
 * }
 */

export const WAKTU_MAKAN = Object.freeze([
  'Sarapan',
  'Makan Siang',
  'Makan Malam',
  'Camilan',
])

/** Target harian (dummy) sebagai acuan progress bar. */
export const TARGET_HARIAN = Object.freeze({
  kalori: 2000, // kcal
  protein: 100, // gram
  karbo: 250, // gram
  lemak: 65, // gram
})

/** Membuat objek makanan baru dengan struktur yang konsisten. */
export function buatMakanan({
  id,
  nama,
  kalori,
  protein,
  karbo,
  lemak,
  waktuMakan = 'Makan Siang',
  tanggal = new Date().toISOString().slice(0, 10),
  sehat = true,
}) {
  return {
    id,
    nama: String(nama).trim(),
    kalori: Number(kalori),
    protein: Number(protein),
    karbo: Number(karbo),
    lemak: Number(lemak),
    waktuMakan,
    tanggal,
    sehat: Boolean(sehat),
  }
}
