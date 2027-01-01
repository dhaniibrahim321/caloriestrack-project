import {
  Activity,
  Calculator,
  ClipboardList,
  Flame,
  LayoutDashboard,
  LogOut,
  Settings2,
  Sparkles,
  X,
} from 'lucide-react'
import { formatAngka } from './tema.js'

const MENU = [
  { id: 'dashboard', label: 'Dashboard', ikon: LayoutDashboard },
  { id: 'log', label: 'Log Makanan', ikon: ClipboardList },
  { id: 'aktivitas', label: 'Aktivitas & Olahraga', ikon: Activity },
  { id: 'rekomendasi', label: 'Rekomendasi Menu', ikon: Sparkles },
  { id: 'kalkulator', label: 'Kalkulator & Target', ikon: Calculator },
]

function IsiSidebar({ activePage, onPilihMenu, targetKalori, onPilihTarget, onLogout, onTutupMobile }) {
  return (
    <>
      {/* Pendar Ambient Hijau dan Kuning/Oranye */}
      <div
        className="pointer-events-none absolute -top-16 -left-16 h-48 w-48 rounded-full bg-emerald-500/12 blur-2xl in-[.light]:bg-emerald-300/25"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-16 -right-16 h-48 w-48 rounded-full bg-amber-500/12 blur-2xl in-[.light]:bg-amber-300/25"
        aria-hidden="true"
      />

      {/* Header Logo + Tombol Tutup khusus Mobile Drawer */}
      <div className="relative z-10 flex flex-col items-center border-b border-emerald-500/15 px-6 pb-5 pt-6 text-center in-[.light]:border-emerald-800/12">
        {onTutupMobile && (
          <button
            type="button"
            onClick={onTutupMobile}
            aria-label="Tutup menu navigasi"
            className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-xl text-fg-soft transition-colors hover:bg-fg/10 hover:text-fg in-[.light]:text-slate-700 in-[.light]:hover:bg-white/60 lg:hidden"
          >
            <X size={20} aria-hidden="true" />
          </button>
        )}

        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-emerald-400 to-amber-400 text-slate-950 shadow-[0_8px_24px_rgba(52,211,153,0.3)] in-[.light]:shadow-[0_6px_18px_rgba(16,185,129,0.25)] lg:h-16 lg:w-16">
          <Flame size={30} className="text-slate-950" aria-hidden="true" />
        </div>
        <div className="mt-3">
          <p className="text-xl font-extrabold leading-tight tracking-tight text-fg in-[.light]:text-slate-900">
            CaloriesTrack
          </p>
          <p className="mt-0.5 text-xs font-medium text-fg-soft/80 in-[.light]:text-slate-600">
            Nutrisi & Aktivitas
          </p>
        </div>
      </div>

      {/* Navigasi Utama - Tanpa Gradasi di Tombol */}
      <nav className="relative z-10 mt-4 flex-1 space-y-1.5 overflow-y-auto px-4" aria-label="Navigasi utama">
        {MENU.map(({ id, label, ikon: Ikon }) => {
          const aktif = activePage === id
          return (
            <button
              key={id}
              type="button"
              onClick={() => onPilihMenu(id)}
              aria-current={aktif ? 'page' : undefined}
              className={`group relative flex w-full items-center justify-start gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                aktif
                  ? 'bg-fg/12 font-semibold text-fg in-[.light]:bg-white/75 in-[.light]:text-slate-900 in-[.light]:shadow-xs'
                  : 'text-fg-soft/80 hover:bg-fg/[0.06] hover:text-fg in-[.light]:text-slate-700 in-[.light]:hover:bg-white/45 in-[.light]:hover:text-slate-900'
              }`}
            >
              <Ikon
                size={20}
                aria-hidden="true"
                className={`shrink-0 transition-colors ${
                  aktif
                    ? 'text-brand in-[.light]:text-emerald-700'
                    : 'text-muted group-hover:text-fg in-[.light]:text-slate-600 in-[.light]:group-hover:text-slate-900'
                }`}
              />
              <span>{label}</span>
              {aktif && (
                <span className="absolute left-1 h-5 w-1 rounded-full bg-brand in-[.light]:bg-emerald-700" />
              )}
            </button>
          )
        })}
      </nav>

      {/* Bagian Bawah: Target & Keluar */}
      <div className="relative z-10 space-y-2 border-t border-emerald-500/15 p-4 in-[.light]:border-emerald-800/12">
        <button
          type="button"
          onClick={onPilihTarget}
          aria-haspopup="dialog"
          title="Target Nutrisi & Settings"
          className="group flex w-full items-center justify-start gap-3 rounded-xl border border-line bg-fg/[0.04] px-4 py-3 text-left text-muted transition-colors hover:bg-fg/[0.08] hover:text-fg in-[.light]:border-slate-900/12 in-[.light]:bg-white/65 in-[.light]:text-slate-800 in-[.light]:hover:bg-white/85"
        >
          <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-fg/10 text-brand in-[.light]:bg-emerald-600/15 in-[.light]:text-emerald-800">
            <Settings2 size={18} aria-hidden="true" />
          </div>
          <span>
            <span className="block text-xs font-semibold text-fg in-[.light]:text-slate-900">
              Target & Preferensi
            </span>
            <span className="block text-[11px] font-medium tabular-nums text-fg-soft/80 in-[.light]:text-slate-600">
              {formatAngka(targetKalori)} kcal / hari
            </span>
          </span>
        </button>

        {onLogout && (
          <button
            type="button"
            onClick={onLogout}
            title="Keluar ke halaman Login"
            className="flex w-full items-center justify-start gap-2.5 rounded-xl px-4 py-2.5 text-xs font-medium text-fg-soft/80 transition-colors hover:bg-bahaya/15 hover:text-bahaya in-[.light]:text-slate-700 in-[.light]:hover:bg-rose-600/12 in-[.light]:hover:text-rose-700"
          >
            <LogOut size={16} aria-hidden="true" />
            <span>Keluar</span>
          </button>
        )}
      </div>
    </>
  )
}

export default function Sidebar({
  activePage,
  onNavigate,
  targetKalori,
  onBukaTarget,
  onLogout,
  mobileTerbuka = false,
  onTutupMobile,
}) {
  const pilihMenu = (id) => {
    onNavigate(id)
    onTutupMobile?.()
  }

  const pilihTarget = () => {
    onTutupMobile?.()
    onBukaTarget()
  }

  const pilihLogout = () => {
    onTutupMobile?.()
    onLogout?.()
  }

  return (
    <>
      {/* Sidebar Desktop (hanya muncul di layar >= lg / 1024px) */}
      <aside className="relative hidden w-64 shrink-0 flex-col overflow-hidden border-r border-emerald-500/20 bg-linear-to-b from-emerald-950/35 to-amber-950/25 backdrop-blur-2xl in-[.light]:border-emerald-700/15 in-[.light]:from-emerald-100/95 in-[.light]:to-amber-100/90 lg:flex">
        <IsiSidebar
          activePage={activePage}
          onPilihMenu={onNavigate}
          targetKalori={targetKalori}
          onPilihTarget={onBukaTarget}
          onLogout={onLogout}
        />
      </aside>

      {/* Mobile Drawer Sidebar (transisi slide-in/out halus dari kiri + backdrop fade) */}
      <div
        className={`fixed inset-0 z-40 flex lg:hidden ${
          mobileTerbuka ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
        role="dialog"
        aria-modal={mobileTerbuka}
        aria-hidden={!mobileTerbuka}
        aria-label="Menu navigasi mobile"
      >
        {/* Backdrop gelap dengan transisi fade halus */}
        <button
          type="button"
          tabIndex={mobileTerbuka ? 0 : -1}
          aria-label="Tutup menu"
          onClick={onTutupMobile}
          className={`fixed inset-0 bg-black/55 backdrop-blur-xs transition-opacity duration-300 ease-out ${
            mobileTerbuka ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Panel Drawer Kiri dengan transisi geser exponential ease-out */}
        <aside
          className={`relative z-10 flex h-dvh w-72 max-w-[82vw] flex-col overflow-hidden border-r border-emerald-500/25 bg-canvas bg-linear-to-b from-emerald-950/95 to-amber-950/90 shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform in-[.light]:border-emerald-700/20 in-[.light]:from-emerald-100 in-[.light]:to-amber-100 ${
            mobileTerbuka ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <IsiSidebar
            activePage={activePage}
            onPilihMenu={pilihMenu}
            targetKalori={targetKalori}
            onPilihTarget={pilihTarget}
            onLogout={onLogout ? pilihLogout : undefined}
            onTutupMobile={onTutupMobile}
          />
        </aside>
      </div>
    </>
  )
}
