import { useState } from 'react'
import { ArrowLeft, Eye, EyeOff, Flame } from 'lucide-react'

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96Z"
      />
    </svg>
  )
}

export default function LoginPage({ onLogin, onKembaliKeLanding }) {
  const [email, setEmail] = useState('')
  const [kataSandi, setKataSandi] = useState('')
  const [tampilkanSandi, setTampilkanSandi] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    onLogin()
  }

  return (
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-slate-950 font-sans text-white">
      {/* Foto latar penuh sinematik */}
      <img
        src="/login-bg.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full scale-[1.01] object-cover object-center"
      />

      {/* Lapisan scrim halus agar tipografi putih kiri & kartu frosted glass kanan selalu kontras */}
      <div
        className="pointer-events-none absolute inset-0 bg-linear-to-r from-slate-950/70 via-slate-950/35 to-slate-950/20"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-linear-to-t from-slate-950/55 via-transparent to-slate-950/30"
        aria-hidden="true"
      />

      {/* Tombol Kembali ke Landing Page di pojok kiri atas */}
      {onKembaliKeLanding && (
        <button
          type="button"
          onClick={onKembaliKeLanding}
          className="absolute left-6 top-6 z-20 inline-flex items-center gap-2 rounded-full border border-white/20 bg-slate-950/35 px-4 py-2 text-xs font-semibold text-white/90 backdrop-blur-md transition-colors hover:bg-slate-950/55 hover:text-white sm:left-10 sm:top-8"
        >
          <ArrowLeft size={14} aria-hidden="true" />
          <span>Kembali ke Beranda</span>
        </button>
      )}

      {/* Kontainer Utama: Kiri Teks Editorial di atas foto, Kanan Kartu Frosted Glass */}
      <main className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-6 py-24 sm:px-10 lg:grid-cols-12 lg:gap-10">
        {/* SISI KIRI: Brand Mark + Display Condensed Headline */}
        <section className="lg:col-span-6" aria-labelledby="judul-login-hero">
          <div className="inline-flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 text-emerald-300 ring-1 ring-white/25 backdrop-blur-md">
              <Flame size={20} aria-hidden="true" />
            </span>
            <span className="text-xl font-bold tracking-[0.18em] uppercase text-white">
              CaloriesTrack
            </span>
          </div>

          <h1
            id="judul-login-hero"
            className="mt-6 text-6xl font-extrabold uppercase leading-[0.94] tracking-tight text-white drop-shadow-[0_6px_24px_rgba(0,0,0,0.35)] sm:text-7xl xl:text-[5.25rem]"
            style={{ fontFamily: 'var(--font-display-condensed)' }}
          >
            <span className="block">Jaga Ritme</span>
            <span className="block">Nutrisimu</span>
          </h1>

          <p className="mt-6 text-xl font-semibold leading-snug text-white drop-shadow-xs sm:text-2xl">
            Langkah Nyata Menuju Tubuh Ideal.
          </p>

          <p className="mt-3 max-w-md text-sm leading-relaxed text-white/85 sm:text-base">
            Mulai perjalanan sehatmu hari ini — catat kalori harian, seimbangkan makronutrisi, dan
            pantau progres kebugaranmu dari satu tempat.
          </p>
        </section>

        {/* SISI KANAN: Kartu Login Frosted Glass Transparan persis Referensi */}
        <section className="flex w-full justify-center lg:col-span-6 lg:justify-end" aria-label="Formulir masuk">
          <div className="w-full max-w-[430px] rounded-[28px] border border-white/25 bg-white/15 p-8 shadow-[0_28px_70px_rgba(0,0,0,0.35)] backdrop-blur-2xl sm:p-10">
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div>
                <label htmlFor="loginEmail" className="mb-2 block text-xs font-semibold text-white/95">
                  Email
                </label>
                <input
                  id="loginEmail"
                  type="email"
                  autoComplete="username"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Masukkan email kamu"
                  className="w-full rounded-xl bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 shadow-xs transition-shadow focus:outline-none focus:ring-2 focus:ring-emerald-400"
                />
              </div>

              <div>
                <label htmlFor="loginPassword" className="mb-2 block text-xs font-semibold text-white/95">
                  Kata Sandi
                </label>
                <div className="relative">
                  <input
                    id="loginPassword"
                    type={tampilkanSandi ? 'text' : 'password'}
                    autoComplete="current-password"
                    value={kataSandi}
                    onChange={(e) => setKataSandi(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full rounded-xl bg-white px-4 py-3 pr-11 text-sm text-slate-900 placeholder:text-slate-400 shadow-xs transition-shadow focus:outline-none focus:ring-2 focus:ring-emerald-400"
                  />
                  <button
                    type="button"
                    onClick={() => setTampilkanSandi((s) => !s)}
                    aria-label={tampilkanSandi ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                    className="absolute right-2.5 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
                  >
                    {tampilkanSandi ? (
                      <EyeOff size={16} aria-hidden="true" />
                    ) : (
                      <Eye size={16} aria-hidden="true" />
                    )}
                  </button>
                </div>

                <div className="mt-2.5 flex justify-end">
                  <button
                    type="button"
                    onClick={onLogin}
                    className="text-xs font-medium text-white/90 underline underline-offset-4 transition-colors hover:text-white"
                  >
                    Lupa kata sandi?
                  </button>
                </div>
              </div>

              {/* Tombol Utama: Langsung masuk tanpa data/validasi */}
              <button
                type="submit"
                className="w-full rounded-xl bg-emerald-500 py-3.5 text-sm font-bold uppercase tracking-[0.08em] text-white shadow-[0_12px_28px_rgba(16,185,129,0.42)] transition-all duration-200 hover:bg-emerald-400 active:scale-[0.98]"
              >
                Masuk
              </button>
            </form>

            {/* Garis pemisah "atau" */}
            <div className="my-6 flex items-center gap-4 text-xs font-medium text-white/80">
              <span className="h-px flex-1 bg-white/30" aria-hidden="true" />
              <span>atau</span>
              <span className="h-px flex-1 bg-white/30" aria-hidden="true" />
            </div>

            {/* Masuk dengan Google */}
            <button
              type="button"
              onClick={onLogin}
              className="flex w-full items-center justify-center gap-2.5 rounded-xl py-2.5 text-sm font-semibold text-white/95 transition-colors hover:bg-white/10"
            >
              <GoogleIcon />
              <span>Masuk dengan Google</span>
            </button>

            {/* Daftar akun baru */}
            <p className="mt-5 text-center text-xs text-white/85">
              Pengguna baru?{' '}
              <button
                type="button"
                onClick={onLogin}
                className="font-semibold text-white underline underline-offset-4 transition-colors hover:text-emerald-200"
              >
                Buat Akun
              </button>
            </p>
          </div>
        </section>
      </main>
    </div>
  )
}
