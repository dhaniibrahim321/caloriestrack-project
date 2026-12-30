import { useEffect, useRef, useState } from 'react'
import {
  Activity,
  ArrowRight,
  Calculator,
  Check,
  Clock,
  Droplets,
  Flame,
  Lock,
  Moon,
  Sparkles,
  Sun,
} from 'lucide-react'

const FITUR_KLINIS = [
  {
    ikon: Calculator,
    warna: 'text-brand',
    judul: 'Mifflin-St Jeor & TDEE',
    deskripsi:
      'Menghitung kebutuhan energi basal dan harian secara presisi berdasarkan jenis kelamin, usia, berat, tinggi badan, serta tingkat aktivitas.',
  },
  {
    ikon: Activity,
    warna: 'text-peringatan',
    judul: 'Estimasi Olahraga METs',
    deskripsi:
      'Cukup pilih kategori olahraga, intensitas, dan durasi latihan — sistem menghitung otomatis kalori yang terbakar sesuai berat badanmu.',
  },
  {
    ikon: Droplets,
    warna: 'text-air',
    judul: 'Hidrasi Standar WHO',
    deskripsi:
      'Target kebutuhan air minum otomatis 35 ml per kilogram berat badan lengkap dengan jurnal gelas harian yang interaktif.',
  },
  {
    ikon: Sparkles,
    warna: 'text-lemak',
    judul: 'Distribusi Makro AMDR',
    deskripsi:
      'Memantau proporsi karbohidrat, protein, dan lemak harian dalam grafik cincin agar keseimbangan gizi tetap terjaga.',
  },
]

const CONTOH_MENU = [
  {
    nama: 'Ayam Bakar Kecap & Lalapan',
    kategori: 'High Protein',
    kalori: '385 kcal',
    protein: '38g Protein',
    gambar: '/menu/ayam-bakar.jpg',
  },
  {
    nama: 'Gado-Gado Sayur, Tahu & Tempe',
    kategori: 'Menu Terjangkau',
    kalori: '410 kcal',
    protein: '20g Protein',
    gambar: '/menu/gado-gado.jpg',
  },
  {
    nama: 'Ikan Tongkol Asam Padeh',
    kategori: 'Protein Laut',
    kalori: '340 kcal',
    protein: '36g Protein',
    gambar: '/menu/ikan-tongkol.jpg',
  },
  {
    nama: 'Beef Rice Bowl (Gyudon)',
    kategori: 'High Kalori',
    kalori: '610 kcal',
    protein: '34g Protein',
    gambar: '/menu/beef-bowl.jpg',
  },
]

const LANGKAH_MULAI = [
  {
    nomor: '01',
    judul: 'Atur Profil Biometrik',
    deskripsi:
      'Masukkan tinggi badan, berat badan, usia, dan tingkat aktivitas. Sistem langsung menyusun target kalori, makro, dan air harianmu.',
  },
  {
    nomor: '02',
    judul: 'Catat Makanan & Olahraga',
    deskripsi:
      'Tambahkan asupan makanan atau pilih langsung dari 16 menu Nusantara, lalu catat sesi olahraga dengan kalkulasi kalori otomatis.',
  },
  {
    nomor: '03',
    judul: 'Pantau Ritme & Konsistensi',
    deskripsi:
      'Lihat sisa kuota kalori, tren 7 hari, jurnal hidrasi, hingga kalender streak 15 minggu dari satu dashboard terpadu.',
  },
]

/**
 * Wrapper Lazy Scroll Section:
 * Desain di dalam section TIDAK dirender sebelum user men-scroll hingga section memasuki viewport.
 * Saat masuk layar (IntersectionObserver), konten langsung di-mount dengan animasi muncul halus.
 */
function LayarScrollLazy({ id, className = '', children }) {
  const sectionRef = useRef(null)
  const [terlihat, setTerlihat] = useState(false)

  useEffect(() => {
    const elemen = sectionRef.current
    if (!elemen || terlihat) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTerlihat(true)
          observer.disconnect()
        }
      },
      { threshold: 0.16 },
    )

    observer.observe(elemen)
    return () => observer.disconnect()
  }, [terlihat])

  return (
    <section
      id={id}
      ref={sectionRef}
      className={`relative flex min-h-screen w-full items-center justify-center scroll-mt-16 ${className}`}
    >
      {terlihat ? children : null}
    </section>
  )
}

export default function LandingPage({ isLight, onToggleTheme, onBukaLogin, onLangsungMasuk, tahun = 2026 }) {
  const [bagianAktif, setBagianAktif] = useState('beranda')

  return (
    <div className="min-h-screen w-full bg-canvas font-sans text-fg transition-colors duration-300">
      {/* ==================== NAVBAR FULL-WIDTH EDGE-TO-EDGE ALA CHROME ==================== */}
      <header className="fixed inset-x-0 top-0 z-30 border-b border-line bg-canvas/90 backdrop-blur-xl">
        <div className="flex h-16 w-full items-center justify-between gap-4 px-4 sm:px-6">
          {/* Kiri: Logo + Menu Navigasi berdampingan persis gaya Chrome */}
          <div className="flex h-full items-center gap-8 lg:gap-10">
            <a
              href="#beranda"
              onClick={() => setBagianAktif('beranda')}
              className="flex items-center gap-2.5"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-br from-emerald-400 to-amber-400 text-slate-950">
                <Flame size={20} aria-hidden="true" />
              </span>
              <span className="text-lg font-extrabold tracking-tight text-fg">CaloriesTrack</span>
            </a>

            <nav
              className="hidden h-full items-center gap-7 text-sm font-medium md:flex"
              aria-label="Navigasi beranda"
            >
              {[
                { id: 'beranda', label: 'Beranda' },
                { id: 'fitur', label: 'Fitur Klinis' },
                { id: 'menu-nusantara', label: 'Menu Nusantara' },
                { id: 'cara-kerja', label: 'Cara Kerja' },
              ].map((item) => {
                const aktif = bagianAktif === item.id
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setBagianAktif(item.id)}
                    className={`relative flex h-full items-center transition-colors ${
                      aktif ? 'font-semibold text-fg' : 'text-fg-soft hover:text-fg'
                    }`}
                  >
                    {item.label}
                    {aktif && (
                      <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-brand" />
                    )}
                  </a>
                )
              })}
            </nav>
          </div>

          {/* Kanan: Toggle Tema + Masuk + Pill CTA Utama */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isLight ? 'Beralih ke mode gelap' : 'Beralih ke mode terang'}
              title={isLight ? 'Mode Gelap' : 'Mode Terang'}
              className="grid h-9 w-9 place-items-center rounded-full border border-line bg-surface text-fg-soft transition-colors hover:border-brand/40 hover:text-fg active:scale-95"
            >
              {isLight ? (
                <Moon size={16} aria-hidden="true" />
              ) : (
                <Sun size={16} className="text-amber-400" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={onBukaLogin}
              className="hidden rounded-full px-4 py-2 text-sm font-semibold text-fg-soft transition-colors hover:text-fg sm:inline-flex"
            >
              Masuk
            </button>

            <button
              type="button"
              onClick={onBukaLogin}
              className="rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-emerald-500 active:scale-[0.98]"
            >
              Mulai CaloriesTrack
            </button>
          </div>
        </div>
      </header>

      <main className="w-full">
        {/* ==================== LAYAR 1 (FULL-BLEED 100% EDGE-TO-EDGE TANPA PADDING KIRI-KANAN) ==================== */}
        <section
          id="beranda"
          aria-labelledby="hero-headline"
          className="relative flex min-h-screen w-full flex-col items-center justify-between overflow-hidden px-0 pt-24 text-center"
          style={{
            backgroundColor: isLight ? '#ffffff' : '#0b0f14',
            backgroundImage: isLight
              ? 'radial-gradient(rgba(15, 23, 42, 0.08) 1px, transparent 1px)'
              : 'radial-gradient(rgba(241, 245, 249, 0.06) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        >
          {/* Pendar pastel kiri (hijau segar) dan kanan (amber hangat) persis aura penuh Chrome */}
          <div
            className="pointer-events-none absolute -left-32 top-1/4 h-[34rem] w-[34rem] rounded-full bg-emerald-400/20 blur-[120px] in-[.light]:bg-emerald-300/40"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -right-32 top-1/3 h-[34rem] w-[34rem] rounded-full bg-amber-400/18 blur-[120px] in-[.light]:bg-amber-200/55"
            aria-hidden="true"
          />

          {/* Widget ChronoTask Melayang di Tepi Kiri Atas (hanya layar lebar agar tidak menabrak preview bawah) */}
          <div
            className="pointer-events-none absolute left-8 top-28 hidden w-52 select-none text-left xl:block 2xl:left-16"
            aria-hidden="true"
          >
            <div className="relative -rotate-3 rounded-lg bg-[#fef08a] p-4 text-slate-800 shadow-[0_14px_28px_rgba(15,23,42,0.12)]">
              <span className="absolute -top-2 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-rose-500 ring-2 ring-rose-300" />
              <p
                className="text-base font-semibold leading-snug text-slate-800"
                style={{ fontFamily: 'var(--font-handwriting)' }}
              >
                Catat sarapan oatmeal & penuhi 8 gelas air hari ini biar target kalori tercapai!
              </p>
            </div>
            <div className="relative -mt-4 ml-4 grid h-11 w-11 rotate-6 place-items-center rounded-xl border border-slate-200/80 bg-white shadow-lg">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-emerald-500 text-white">
                <Check size={15} strokeWidth={3} />
              </span>
            </div>
          </div>

          {/* Widget ChronoTask Melayang di Tepi Kanan Atas */}
          <div
            className="pointer-events-none absolute right-8 top-28 hidden w-56 select-none text-left xl:block 2xl:right-16"
            aria-hidden="true"
          >
            <div className="relative rotate-3 rounded-2xl border border-slate-200/90 bg-white/95 p-3.5 text-slate-900 shadow-[0_16px_34px_rgba(15,23,42,0.10)]">
              <div className="flex items-center justify-between text-[11px] font-bold text-slate-800">
                <span>Pengingat Makan</span>
                <Clock size={13} className="text-emerald-600" />
              </div>
              <div className="mt-2.5 rounded-xl bg-slate-50 p-2.5">
                <p className="text-xs font-bold text-slate-900">Dada Ayam Bakar</p>
                <p className="mt-0.5 text-[11px] text-slate-500">12:30 • 42g Protein</p>
              </div>
            </div>
          </div>

          {/* PUSAT HERO: Ikon + Headline Besar + Subjudul Aksen + CTA */}
          <div className="relative z-10 mx-auto mt-4 flex max-w-3xl flex-col items-center px-4 sm:mt-8">
            {/* Ikon Tengah Bersih seperti Logo Chrome */}
            <div className="grid h-14 w-14 place-items-center rounded-2xl bg-linear-to-br from-emerald-400 to-amber-400 text-slate-950 shadow-[0_12px_30px_rgba(16,185,129,0.28)]">
              <Flame size={28} aria-hidden="true" />
            </div>

            {/* Headline Jumbo 3 Baris Rapat */}
            <h1
              id="hero-headline"
              className="mt-6 text-balance text-4xl font-extrabold leading-[1.06] tracking-[-0.035em] text-fg sm:text-6xl lg:text-[4.25rem]"
            >
              Pantau nutrisi tepat
              <br />
              di setiap momen
              <br />
              harian Anda
            </h1>

            {/* Subjudul dengan sorotan warna brand */}
            <p className="mt-5 text-base font-medium text-fg-soft sm:text-xl">
              <span className="font-bold text-brand">CaloriesTrack</span>, asisten pelacak kalori
              dan makronutrisi harian Anda
            </p>

            {/* Tombol CTA Pill */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={onBukaLogin}
                className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(5,150,105,0.3)] transition-all hover:bg-emerald-500 active:scale-[0.98]"
              >
                <span>Mulai Sekarang</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onLangsungMasuk}
                className="rounded-full border border-line bg-surface/90 px-6 py-3.5 text-sm font-semibold text-fg transition-colors hover:border-brand/40 hover:text-brand active:scale-[0.98]"
              >
                Lihat Demo Dashboard
              </button>
            </div>
          </div>

          {/* PREVIEW JENDELA BROWSER MENGINTIP DI BAGIAN BAWAH LAYAR (PERSIS REFERENSI CHROME) */}
          <div className="relative z-10 mx-auto mt-12 w-full max-w-5xl px-4 sm:px-6">
            <div className="overflow-hidden rounded-t-3xl border border-b-0 border-line bg-surface shadow-[0_-8px_50px_rgba(15,23,42,0.12)] backdrop-blur-xl">
              {/* Bar Browser Atas */}
              <div className="flex items-center justify-between gap-4 border-b border-line bg-fg/[0.03] px-4 py-3">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <div className="flex flex-1 max-w-sm items-center justify-center gap-1.5 rounded-full border border-line bg-canvas/80 px-3 py-1 text-[11px] font-medium text-muted">
                  <Lock size={11} className="text-brand" aria-hidden="true" />
                  <span>caloriestrack.app/dashboard</span>
                </div>
                <span className="hidden rounded-full bg-brand/15 px-2.5 py-0.5 text-[11px] font-semibold text-brand sm:inline-block">
                  Live Preview
                </span>
              </div>

              {/* Cuplikan Konten Dashboard Mengintip */}
              <div className="grid grid-cols-1 gap-4 p-5 text-left sm:grid-cols-12 sm:p-6">
                <div className="rounded-2xl border border-line bg-canvas/70 p-4 sm:col-span-7">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                    Kalori Hari Ini
                  </span>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-3xl font-extrabold tabular-nums text-fg sm:text-4xl">
                      1.013
                    </span>
                    <span className="text-xs font-medium text-muted">/ 2.250 kcal</span>
                  </div>
                  <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-fg/10">
                    <div className="h-full w-[45%] rounded-full bg-linear-to-r from-emerald-500 to-amber-400" />
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2 text-[11px] font-semibold tabular-nums">
                    <span className="rounded-full bg-karbo/15 px-2.5 py-0.5 text-karbo">
                      Karbo 115g
                    </span>
                    <span className="rounded-full bg-protein/15 px-2.5 py-0.5 text-protein">
                      Protein 70g
                    </span>
                    <span className="rounded-full bg-lemak/15 px-2.5 py-0.5 text-lemak">
                      Lemak 31g
                    </span>
                  </div>
                </div>

                <div className="rounded-2xl border border-line bg-canvas/70 p-4 sm:col-span-5">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                    Catatan Terbaru
                  </span>
                  <ul className="mt-2.5 space-y-2 text-xs">
                    <li className="flex items-center justify-between rounded-xl bg-fg/[0.04] px-3 py-2">
                      <span className="font-semibold text-fg">Oatmeal dengan Pisang</span>
                      <span className="font-bold tabular-nums text-brand">320 kcal</span>
                    </li>
                    <li className="flex items-center justify-between rounded-xl bg-fg/[0.04] px-3 py-2">
                      <span className="font-semibold text-fg">Dada Ayam Bakar</span>
                      <span className="font-bold tabular-nums text-brand">285 kcal</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== LAYAR 2 (FULL SCREEN, LAZY MOUNT ON SCROLL): FITUR KLINIS ==================== */}
        <LayarScrollLazy id="fitur" className="border-t border-line bg-canvas px-4 py-24 sm:px-8">
          <div className="w-full">
            <div className="max-w-2xl motion-safe:animate-reveal-naik">
              <h2 className="text-3xl font-extrabold tracking-tight text-fg sm:text-4xl lg:text-5xl">
                Dirancang dengan rumus gizi klinis, bukan angka tebakan.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted">
                Setiap target kalori, gram protein, hingga gelas air harianmu dihitung ulang secara
                otomatis ketika profil berat badan, tinggi badan, atau tujuan dietmu berubah.
              </p>
            </div>

            <dl className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {FITUR_KLINIS.map(({ ikon: Ikon, warna, judul, deskripsi }, indeks) => (
                <div
                  key={judul}
                  style={{ animationDelay: `${140 + indeks * 110}ms` }}
                  className="rounded-3xl border border-line bg-surface p-7 motion-safe:animate-reveal-skala"
                >
                  <dt className={`flex items-center gap-2.5 text-base font-bold ${warna}`}>
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-fg/[0.06]">
                      <Ikon size={20} aria-hidden="true" />
                    </span>
                    <span className="text-fg">{judul}</span>
                  </dt>
                  <dd className="mt-3 text-sm leading-relaxed text-muted">{deskripsi}</dd>
                </div>
              ))}
            </dl>
          </div>
        </LayarScrollLazy>

        {/* ==================== LAYAR 3 (FULL SCREEN, LAZY MOUNT ON SCROLL): MENU NUSANTARA ==================== */}
        <LayarScrollLazy
          id="menu-nusantara"
          className="border-t border-line bg-fg/[0.015] px-4 py-24 sm:px-8"
        >
          <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4 motion-safe:animate-reveal-kiri">
              <h2 className="text-3xl font-extrabold tracking-tight text-fg sm:text-4xl lg:text-5xl">
                16 Rekomendasi Menu Nusantara
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted">
                Bingung memilih makanan yang cocok dengan sisa kuota kalorimu hari ini? Saring menu
                terjangkau, tinggi protein, rendah kalori, hingga menu bulking hanya dengan satu
                klik.
              </p>
              <button
                type="button"
                onClick={onLangsungMasuk}
                className="mt-8 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-6 py-3 text-sm font-semibold text-fg transition-colors hover:border-brand/40 hover:text-brand"
              >
                <span>Jelajahi Katalog Menu</span>
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            </div>

            <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8">
              {CONTOH_MENU.map((item, indeks) => (
                <li
                  key={item.nama}
                  style={{ animationDelay: `${150 + indeks * 120}ms` }}
                  className="overflow-hidden rounded-3xl border border-line bg-surface motion-safe:animate-reveal-kanan"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={item.gambar}
                      alt={item.nama}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute left-3 top-3 rounded-full border border-white/20 bg-black/55 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                      {item.kategori}
                    </span>
                  </div>
                  <div className="p-4">
                    <p className="truncate text-sm font-bold text-fg">{item.nama}</p>
                    <p className="mt-1 text-xs tabular-nums text-muted">
                      <span className="font-semibold text-brand">{item.kalori}</span> • {item.protein}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </LayarScrollLazy>

        {/* ==================== LAYAR 4 (FULL SCREEN, LAZY MOUNT ON SCROLL): CARA KERJA + CTA ==================== */}
        <LayarScrollLazy id="cara-kerja" className="border-t border-line bg-canvas px-4 py-24 sm:px-8">
          <div className="flex w-full flex-col justify-between gap-14">
            <div className="max-w-2xl motion-safe:animate-reveal-naik">
              <h2 className="text-3xl font-extrabold tracking-tight text-fg sm:text-4xl lg:text-5xl">
                Mulai dalam tiga langkah sederhana
              </h2>
              <p className="mt-4 text-base text-muted">
                Tidak perlu konfigurasi rumit — atur profil sekali, lalu pantau ritme nutrisimu
                setiap hari.
              </p>
            </div>

            <ol className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {LANGKAH_MULAI.map((step, indeks) => (
                <li
                  key={step.nomor}
                  style={{ animationDelay: `${180 + indeks * 130}ms` }}
                  className="border-t border-line pt-6 motion-safe:animate-reveal-naik"
                >
                  <span className="text-sm font-bold tabular-nums text-brand">{step.nomor}</span>
                  <h3 className="mt-3 text-xl font-bold tracking-tight text-fg">{step.judul}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">{step.deskripsi}</p>
                </li>
              ))}
            </ol>

            <div
              style={{ animationDelay: '520ms' }}
              className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-brand/25 bg-linear-to-r from-emerald-500/12 to-amber-500/10 p-8 motion-safe:animate-reveal-skala sm:flex-row sm:items-center sm:p-10"
            >
              <div>
                <h3 className="text-2xl font-extrabold tracking-tight text-fg">
                  Siap menjaga pola makanmu lebih terukur?
                </h3>
                <p className="mt-1.5 text-sm text-fg-soft">
                  Masuk sekarang atau langsung coba seluruh fitur di dashboard demo.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={onBukaLogin}
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(5,150,105,0.3)] transition-colors hover:bg-emerald-500 active:scale-[0.98]"
                >
                  <span>Masuk ke Akun</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onLangsungMasuk}
                  className="rounded-full border border-line bg-surface px-6 py-3.5 text-sm font-semibold text-fg transition-colors hover:border-brand/40 hover:text-brand active:scale-[0.98]"
                >
                  Buka Dashboard
                </button>
              </div>
            </div>
          </div>
        </LayarScrollLazy>
      </main>

      {/* FOOTER FULL-WIDTH */}
      <footer className="border-t border-line py-8">
        <div className="flex w-full flex-wrap items-center justify-between gap-4 px-6 text-xs text-muted sm:px-10">
          <div className="flex items-center gap-2 font-semibold text-fg">
            <Flame size={15} className="text-brand" aria-hidden="true" />
            <span>CaloriesTrack</span>
          </div>
          <span>© {tahun} CaloriesTrack — Sistem Pelacak Kalori, Nutrisi & Aktivitas Harian.</span>
        </div>
      </footer>
    </div>
  )
}
