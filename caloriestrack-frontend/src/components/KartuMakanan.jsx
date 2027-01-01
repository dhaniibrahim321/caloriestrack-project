import { Leaf, Pencil, Trash2 } from 'lucide-react'
import { MAKRO } from './tema.js'

/** Baris riwayat makanan responsif (2 baris rapi di mobile, 1 baris ringkas di desktop). */
export default function KartuMakanan({
  makanan,
  onEdit,
  onDelete,
  sedangDiedit = false,
  sedangMenghapus = false,
}) {
  return (
    <li
      className={`flex flex-col gap-3 rounded-xl border p-3.5 transition-colors sm:flex-row sm:items-center sm:justify-between ${
        sedangDiedit
          ? 'border-brand/50 bg-brand/10'
          : 'border-transparent bg-fg/[0.03] hover:bg-fg/[0.06]'
      }`}
    >
      {/* Baris Atas Mobile / Kolom Kiri Desktop: Nama, Waktu Makan, Badge Sehat + Kalori (mobile) */}
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-fg">{makanan.nama}</p>
            <div className="mt-1 flex flex-wrap items-center gap-1.5">
              {makanan.waktuMakan && (
                <span className="rounded-md bg-fg/10 px-2 py-0.5 text-[10px] font-semibold text-fg-soft">
                  {makanan.waktuMakan}
                </span>
              )}
              {makanan.sehat && (
                <span
                  title="Kategori menu sehat"
                  className="inline-flex items-center gap-1 rounded-md bg-brand/15 px-1.5 py-0.5 text-[10px] font-semibold text-brand"
                >
                  <Leaf size={10} aria-hidden="true" />
                  Sehat
                </span>
              )}
            </div>
          </div>

          {/* Kalori khusus tampilan Mobile (pojok kanan atas kartu) */}
          <p className="shrink-0 text-right sm:hidden">
            <span className="block text-lg font-bold leading-none tabular-nums text-fg">
              {makanan.kalori}
            </span>
            <span className="block text-[10px] uppercase tracking-wider text-muted">kcal</span>
          </p>
        </div>

        {/* Baris Bawah Mobile: Pill Makro + Aksi Edit/Hapus */}
        <div className="mt-2.5 flex items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {MAKRO.map(({ kunci, label, singkat, badge }) => (
              <span
                key={kunci}
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium tabular-nums sm:text-xs ${badge}`}
              >
                <span aria-hidden="true">{singkat}</span>
                <span className="sr-only">{label}</span> {makanan[kunci]}g
              </span>
            ))}
          </div>

          {(onEdit || onDelete) && (
            <div className="flex shrink-0 items-center gap-1 sm:hidden">
              {onEdit && (
                <button
                  type="button"
                  onClick={() => onEdit(makanan)}
                  aria-label={`Edit ${makanan.nama}`}
                  className={`rounded-lg p-1.5 transition-colors ${
                    sedangDiedit
                      ? 'bg-brand/20 text-brand'
                      : 'bg-fg/[0.05] text-muted hover:bg-brand/15 hover:text-brand'
                  }`}
                >
                  <Pencil size={14} aria-hidden="true" />
                </button>
              )}
              {onDelete && (
                <button
                  type="button"
                  disabled={sedangMenghapus}
                  onClick={() => onDelete(makanan.id)}
                  aria-label={`Hapus ${makanan.nama}`}
                  className="rounded-lg bg-fg/[0.05] p-1.5 text-muted transition-colors hover:bg-bahaya/15 hover:text-bahaya disabled:opacity-40"
                >
                  <Trash2 size={14} aria-hidden="true" />
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Kolom Kanan Desktop: Kalori + Aksi Edit/Hapus */}
      <div className="hidden shrink-0 items-center gap-2.5 sm:flex">
        <p className="text-right">
          <span className="block text-xl font-bold tabular-nums text-fg">{makanan.kalori}</span>
          <span className="block text-[10px] uppercase tracking-wider text-muted">kcal</span>
        </p>

        {(onEdit || onDelete) && (
          <div className="flex items-center gap-1 border-l border-line pl-2">
            {onEdit && (
              <button
                type="button"
                onClick={() => onEdit(makanan)}
                aria-label={`Edit ${makanan.nama}`}
                title="Ubah catatan makanan"
                className={`rounded-lg p-1.5 transition-colors ${
                  sedangDiedit
                    ? 'bg-brand/20 text-brand'
                    : 'text-muted hover:bg-brand/15 hover:text-brand'
                }`}
              >
                <Pencil size={15} aria-hidden="true" />
              </button>
            )}
            {onDelete && (
              <button
                type="button"
                disabled={sedangMenghapus}
                onClick={() => onDelete(makanan.id)}
                aria-label={`Hapus ${makanan.nama}`}
                title="Hapus catatan makanan"
                className="rounded-lg p-1.5 text-muted transition-colors hover:bg-bahaya/15 hover:text-bahaya disabled:opacity-40"
              >
                <Trash2 size={15} aria-hidden="true" />
              </button>
            )}
          </div>
        )}
      </div>
    </li>
  )
}
