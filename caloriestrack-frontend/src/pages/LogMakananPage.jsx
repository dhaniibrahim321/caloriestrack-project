import { useState } from 'react'
import { AlertCircle, CheckCircle2, Plus, RefreshCw, Save, UtensilsCrossed, X } from 'lucide-react'
import { WAKTU_MAKAN } from '../domain/Makanan.js'
import { hitungPersen, hitungTotalKalori, hitungTotalMakro } from '../application/logic.js'
import { Cincin } from '../components/Grafik.jsx'
import KartuMakanan from '../components/KartuMakanan.jsx'
import {
  INPUT,
  KARTU,
  LABEL,
  MAKRO,
  TOMBOL_SEKUNDER,
  TOMBOL_UTAMA,
  formatAngka,
} from '../components/tema.js'

const FORM_AWAL = {
  namaMakanan: '',
  kalori: '',
  protein: '',
  karbo: '',
  lemak: '',
  waktuMakan: 'Makan Siang',
  sehat: true,
}

export default function LogMakananPage({
  daftarMakanan,
  target,
  onAddFood,
  onUpdateFood,
  onDeleteFood,
  sedangMemuat = false,
  errorBackend = '',
  onMuatUlang,
}) {
  const [form, setForm] = useState(FORM_AWAL)
  const [idSedangDiedit, setIdSedangDiedit] = useState(null)
  const [sedangMenyimpan, setSedangMenyimpan] = useState(false)
  const [idMenghapus, setIdMenghapus] = useState(null)
  const [notifikasi, setNotifikasi] = useState(null)

  const totalKalori = hitungTotalKalori(daftarMakanan)
  const totalMakro = hitungTotalMakro(daftarMakanan)
  const persenKalori = hitungPersen(totalKalori, target.kalori)

  const handleChange = (event) => {
    const { name, type, value, checked } = event.target
    setForm((sebelumnya) => ({
      ...sebelumnya,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const mulaiEdit = (makanan) => {
    setIdSedangDiedit(makanan.id)
    setForm({
      namaMakanan: makanan.nama,
      kalori: String(makanan.kalori),
      protein: String(makanan.protein),
      karbo: String(makanan.karbo),
      lemak: String(makanan.lemak),
      waktuMakan: makanan.waktuMakan || 'Makan Siang',
      sehat: makanan.sehat ?? true,
    })
    setNotifikasi(null)
  }

  const batalEdit = () => {
    setIdSedangDiedit(null)
    setForm(FORM_AWAL)
    setNotifikasi(null)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const wajib = ['namaMakanan', 'kalori', 'protein', 'karbo', 'lemak']
    const adaYangKosong = wajib.some((kunci) => String(form[kunci]).trim() === '')
    if (adaYangKosong) return

    setSedangMenyimpan(true)
    setNotifikasi(null)

    try {
      const hasil =
        idSedangDiedit !== null && onUpdateFood
          ? await onUpdateFood(idSedangDiedit, form)
          : await onAddFood(form)

      if (hasil && hasil.ok === false) {
        setNotifikasi({ tipe: 'error', pesan: hasil.error })
        return
      }

      setNotifikasi({
        tipe: 'sukses',
        pesan:
          idSedangDiedit !== null
            ? `Catatan "${form.namaMakanan.trim()}" berhasil diperbarui.`
            : `Catatan "${form.namaMakanan.trim()}" berhasil ditambahkan.`,
      })
      setIdSedangDiedit(null)
      setForm(FORM_AWAL)
    } finally {
      setSedangMenyimpan(false)
    }
  }

  const handleHapus = async (id) => {
    if (!onDeleteFood) return
    setIdMenghapus(id)
    setNotifikasi(null)

    try {
      const hasil = await onDeleteFood(id)
      if (hasil && hasil.ok === false) {
        setNotifikasi({ tipe: 'error', pesan: hasil.error })
        return
      }
      if (idSedangDiedit === id) {
        setIdSedangDiedit(null)
        setForm(FORM_AWAL)
      }
      setNotifikasi({
        tipe: 'sukses',
        pesan: hasil?.message || 'Catatan makanan berhasil dihapus.',
      })
    } finally {
      setIdMenghapus(null)
    }
  }

  return (
    <div className="flex min-h-full flex-col gap-4 sm:gap-6">
      {/* Banner peringatan jika server backend NestJS belum aktif */}
      {errorBackend && (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-bahaya/30 bg-bahaya/10 px-4 py-3 text-xs text-bahaya"
        >
          <div className="flex items-center gap-2">
            <AlertCircle size={16} className="shrink-0" aria-hidden="true" />
            <span>{errorBackend}</span>
          </div>
          {onMuatUlang && (
            <button
              type="button"
              onClick={onMuatUlang}
              className="inline-flex items-center gap-1.5 rounded-lg bg-bahaya/20 px-3 py-1.5 font-semibold text-bahaya transition-colors hover:bg-bahaya/30"
            >
              <RefreshCw size={13} aria-hidden="true" />
              Muat Ulang
            </button>
          )}
        </div>
      )}

      <div className="grid flex-1 grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-12">
        {/* Form Tambah / Edit Makanan */}
        <section
          className={`${KARTU} p-4 hover:shadow-[0_0_30px_rgba(16,185,129,0.15)] sm:p-6 lg:col-span-4`}
          aria-labelledby="judul-form"
        >
          <div className="flex items-center justify-between gap-2">
            <h2 id="judul-form" className="text-lg font-semibold tracking-tight text-fg">
              {idSedangDiedit !== null ? 'Ubah catatan makanan' : 'Tambah catatan'}
            </h2>
            {idSedangDiedit !== null && (
              <button
                type="button"
                onClick={batalEdit}
                className="inline-flex items-center gap-1 rounded-lg bg-fg/10 px-2.5 py-1 text-xs font-medium text-fg-soft transition-colors hover:bg-fg/15 hover:text-fg"
              >
                <X size={13} aria-hidden="true" />
                Batal
              </button>
            )}
          </div>

          {notifikasi && (
            <div
              role={notifikasi.tipe === 'error' ? 'alert' : 'status'}
              className={`mt-4 flex items-start gap-2 rounded-xl border px-3.5 py-2.5 text-xs ${
                notifikasi.tipe === 'error'
                  ? 'border-bahaya/30 bg-bahaya/10 text-bahaya'
                  : 'border-brand/30 bg-brand/10 text-brand'
              }`}
            >
              {notifikasi.tipe === 'error' ? (
                <AlertCircle size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
              ) : (
                <CheckCircle2 size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
              )}
              <span>{notifikasi.pesan}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label htmlFor="namaMakanan" className={`${LABEL} mb-1.5 block`}>
                Nama makanan
              </label>
              <input
                id="namaMakanan"
                name="namaMakanan"
                type="text"
                minLength={2}
                required
                value={form.namaMakanan}
                onChange={handleChange}
                placeholder="Contoh: Nasi Merah"
                className={INPUT}
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="kalori" className={`${LABEL} mb-1.5 block`}>
                  Kalori (kcal)
                </label>
                <input
                  id="kalori"
                  name="kalori"
                  type="number"
                  min="0"
                  max="5000"
                  required
                  value={form.kalori}
                  onChange={handleChange}
                  placeholder="0"
                  className={INPUT}
                />
              </div>

              <div>
                <label htmlFor="waktuMakan" className={`${LABEL} mb-1.5 block`}>
                  Waktu makan
                </label>
                <select
                  id="waktuMakan"
                  name="waktuMakan"
                  value={form.waktuMakan}
                  onChange={handleChange}
                  className={`${INPUT} cursor-pointer`}
                >
                  {WAKTU_MAKAN.map((waktu) => (
                    <option key={waktu} value={waktu} className="bg-canvas text-fg">
                      {waktu}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              {MAKRO.map(({ kunci, label, titik }) => (
                <div key={kunci}>
                  <label htmlFor={kunci} className={`${LABEL} mb-1.5 flex items-center gap-1 text-[10px] sm:gap-1.5 sm:text-xs`}>
                    <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${titik}`} aria-hidden="true" />
                    <span className="truncate">{label === 'Karbohidrat' ? 'Karbo' : label} (g)</span>
                  </label>
                  <input
                    id={kunci}
                    name={kunci}
                    type="number"
                    min="0"
                    step="any"
                    required
                    value={form[kunci]}
                    onChange={handleChange}
                    placeholder="0"
                    className={`${INPUT} px-3 sm:px-4`}
                  />
                </div>
              ))}
            </div>

            <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-line bg-fg/[0.02] px-3.5 py-2.5 text-xs text-fg-soft">
              <input
                type="checkbox"
                name="sehat"
                checked={form.sehat}
                onChange={handleChange}
                className="h-4 w-4 rounded accent-emerald-500"
              />
              <span>Tandai sebagai makanan sehat / minim proses</span>
            </label>

            <div className={idSedangDiedit !== null ? 'grid grid-cols-2 gap-2.5' : ''}>
              {idSedangDiedit !== null && (
                <button type="button" onClick={batalEdit} className={TOMBOL_SEKUNDER}>
                  Batal
                </button>
              )}
              <button
                type="submit"
                disabled={sedangMenyimpan}
                className={`${TOMBOL_UTAMA} w-full`}
              >
                {idSedangDiedit !== null ? (
                  <>
                    <Save size={16} aria-hidden="true" />
                    {sedangMenyimpan ? 'Menyimpan...' : 'Simpan perubahan'}
                  </>
                ) : (
                  <>
                    <Plus size={18} aria-hidden="true" />
                    {sedangMenyimpan ? 'Menambahkan...' : 'Tambah catatan'}
                  </>
                )}
              </button>
            </div>
          </form>
        </section>

        {/* Daftar Riwayat Makanan */}
        <section
          className={`${KARTU} flex flex-col p-4 sm:p-6 lg:col-span-8 lg:row-span-2`}
          aria-labelledby="judul-riwayat"
        >
          <div className="flex items-baseline justify-between gap-4">
            <h2 id="judul-riwayat" className={LABEL}>
              Riwayat hari ini
            </h2>
            <span className="text-xs tabular-nums text-muted">
              {sedangMemuat ? 'Memuat dari backend...' : `${daftarMakanan.length} catatan`}
            </span>
          </div>

          {sedangMemuat ? (
            <div className="mt-6 flex flex-1 flex-col items-center justify-center rounded-xl bg-fg/[0.02] px-6 py-14 text-center">
              <RefreshCw size={24} className="animate-spin text-brand" aria-hidden="true" />
              <p className="mt-3 text-sm font-medium text-fg">Memuat catatan makanan dari server...</p>
            </div>
          ) : daftarMakanan.length === 0 ? (
            <div className="mt-6 flex flex-1 flex-col items-center justify-center rounded-xl bg-fg/[0.02] px-6 py-14 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand/10 text-brand">
                <UtensilsCrossed size={28} aria-hidden="true" />
              </div>
              <p className="mt-4 font-medium text-fg">Belum ada data Catatan Makanan</p>
              <p className="mt-1 text-sm text-muted">
                Gunakan formulir untuk mencatat makanan pertamamu.
              </p>
            </div>
          ) : (
            <ul className="mt-5 grid content-start gap-2.5 xl:grid-cols-2">
              {daftarMakanan.map((makanan) => (
                <KartuMakanan
                  key={makanan.id}
                  makanan={makanan}
                  onEdit={mulaiEdit}
                  onDelete={handleHapus}
                  sedangDiedit={idSedangDiedit === makanan.id}
                  sedangMenghapus={idMenghapus === makanan.id}
                />
              ))}
            </ul>
          )}
        </section>

        {/* Ringkasan Total Hari Ini */}
        <section className={`${KARTU} p-4 sm:p-6 lg:col-span-4`} aria-labelledby="judul-total">
          <h2 id="judul-total" className={LABEL}>
            Total hari ini
          </h2>
          <div className="mt-4 flex items-center justify-between gap-4">
            <p className="flex items-baseline gap-1.5">
              <span className="text-4xl font-bold tracking-tight tabular-nums text-fg">
                {formatAngka(totalKalori)}
              </span>
              <span className="text-sm tabular-nums text-muted">
                / {formatAngka(target.kalori)} kcal
              </span>
            </p>
            <Cincin
              persen={persenKalori}
              warna="var(--brand)"
              ukuran={56}
              tebal={5}
              label={`${Math.round(persenKalori)} persen dari target kalori`}
            >
              <span className="text-xs font-semibold tabular-nums text-fg">
                {Math.round(persenKalori)}%
              </span>
            </Cincin>
          </div>
          <ul className="mt-5 space-y-3">
            {MAKRO.map(({ kunci, label, titik }) => {
              const persen = hitungPersen(totalMakro[kunci], target[kunci])
              return (
                <li key={kunci}>
                  <div className="mb-1.5 flex justify-between text-xs">
                    <span className="text-fg-soft">{label}</span>
                    <span className="tabular-nums text-muted">
                      {formatAngka(totalMakro[kunci])} / {formatAngka(target[kunci])} g
                    </span>
                  </div>
                  <div
                    className="h-1.5 overflow-hidden rounded-full bg-fg/10"
                    role="progressbar"
                    aria-label={`Progres ${label}`}
                    aria-valuenow={Math.round(persen)}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  >
                    <div
                      className={`h-full rounded-full transition-[width] duration-700 ease-out ${titik}`}
                      style={{ width: `${persen}%` }}
                    />
                  </div>
                </li>
              )
            })}
          </ul>
        </section>
      </div>
    </div>
  )
}
