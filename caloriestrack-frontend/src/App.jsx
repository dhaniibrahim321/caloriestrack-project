import { useCallback, useEffect, useState } from 'react'
import { buatAktivitas } from './domain/Aktivitas.js'
import { PROFIL_DEFAULT } from './domain/ProfilBiometrik.js'
import { hitungTargetNutrisiLengkap } from './application/hitungNutrisiAhli.js'
import { DATA_AWAL_AKTIVITAS } from './infrastructure/seedData.js'
import {
  ambilSemuaMakanan,
  hapusMakananApi,
  tambahMakananApi,
  ubahMakananApi,
} from './infrastructure/makananApi.js'
import { muatProfilTersimpan, muatTemaTersimpan, simpanProfil, simpanTema } from './infrastructure/storage.js'
import Sidebar from './components/Sidebar.jsx'
import Header from './components/Header.jsx'
import TargetPanel from './components/TargetPanel.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import LogMakananPage from './pages/LogMakananPage.jsx'
import AktivitasPage from './pages/AktivitasPage.jsx'
import RekomendasiPage from './pages/RekomendasiPage.jsx'
import KalkulatorPage from './pages/KalkulatorPage.jsx'
import LandingPage from './pages/LandingPage.jsx'
import LoginPage from './pages/LoginPage.jsx'

export default function App() {
  // State utama: layar publik ('landing' | 'login' | 'app'), navigasi (5 halaman), makanan (dari backend NestJS), aktivitas, target, profil, hidrasi, tema
  const [layarAktif, setLayarAktif] = useState('landing')
  const [activePage, setActivePage] = useState('dashboard')
  const [daftarMakanan, setDaftarMakanan] = useState([])
  const [sedangMemuatMakanan, setSedangMemuatMakanan] = useState(true)
  const [errorBackend, setErrorBackend] = useState('')
  const [daftarAktivitas, setDaftarAktivitas] = useState(DATA_AWAL_AKTIVITAS)
  const [profil, setProfil] = useState(() => muatProfilTersimpan(PROFIL_DEFAULT))
  const [target, setTarget] = useState(() => hitungTargetNutrisiLengkap(profil))
  const [gelasAir, setGelasAir] = useState(4)
  const [panelTargetTerbuka, setPanelTargetTerbuka] = useState(false)
  const [menuMobileTerbuka, setMenuMobileTerbuka] = useState(false)
  const [hariIni] = useState(() => new Date())
  const [isLight, setIsLight] = useState(() => muatTemaTersimpan())

  useEffect(() => {
    document.documentElement.classList.toggle('light', isLight)
    simpanTema(isLight)
  }, [isLight])

  const muatMakananDariBackend = useCallback(async () => {
    setSedangMemuatMakanan(true)
    setErrorBackend('')
    try {
      const data = await ambilSemuaMakanan()
      setDaftarMakanan(Array.isArray(data) ? data : [])
    } catch (error) {
      setErrorBackend(
        error instanceof Error
          ? `Tidak dapat terhubung ke backend NestJS (${error.message}). Pastikan server backend aktif di http://localhost:3000.`
          : 'Gagal memuat data dari backend NestJS.',
      )
    } finally {
      setSedangMemuatMakanan(false)
    }
  }, [])

  useEffect(() => {
    let aktif = true
    async function inisialisasi() {
      try {
        const data = await ambilSemuaMakanan()
        if (aktif) {
          setDaftarMakanan(Array.isArray(data) ? data : [])
          setErrorBackend('')
        }
      } catch (error) {
        if (aktif) {
          setErrorBackend(
            error instanceof Error
              ? `Tidak dapat terhubung ke backend NestJS (${error.message}). Pastikan server backend aktif di http://localhost:3000.`
              : 'Gagal memuat data dari backend NestJS.',
          )
        }
      } finally {
        if (aktif) {
          setSedangMemuatMakanan(false)
        }
      }
    }
    void inisialisasi()
    return () => {
      aktif = false
    }
  }, [])

  const handleAddFood = async (dataForm) => {
    try {
      const payload = {
        nama: String(dataForm.namaMakanan ?? dataForm.nama ?? '').trim(),
        kalori: Number(dataForm.kalori),
        protein: Number(dataForm.protein),
        karbo: Number(dataForm.karbo),
        lemak: Number(dataForm.lemak),
        waktuMakan: dataForm.waktuMakan || 'Makan Siang',
        tanggal: dataForm.tanggal || hariIni.toISOString().slice(0, 10),
        sehat: dataForm.sehat ?? true,
      }
      const makananBaru = await tambahMakananApi(payload)
      setDaftarMakanan((sebelumnya) => [makananBaru, ...sebelumnya])
      setErrorBackend('')
      return { ok: true, data: makananBaru }
    } catch (error) {
      return {
        ok: false,
        error: error instanceof Error ? error.message : 'Gagal menambah catatan makanan.',
      }
    }
  }

  const handleUpdateFood = async (id, dataForm) => {
    try {
      const payload = {
        nama: String(dataForm.namaMakanan ?? dataForm.nama ?? '').trim(),
        kalori: Number(dataForm.kalori),
        protein: Number(dataForm.protein),
        karbo: Number(dataForm.karbo),
        lemak: Number(dataForm.lemak),
        waktuMakan: dataForm.waktuMakan || 'Makan Siang',
        sehat: dataForm.sehat ?? true,
      }
      const makananDiperbarui = await ubahMakananApi(id, payload)
      setDaftarMakanan((sebelumnya) =>
        sebelumnya.map((item) => (item.id === id ? makananDiperbarui : item)),
      )
      setErrorBackend('')
      return { ok: true, data: makananDiperbarui }
    } catch (error) {
      return {
        ok: false,
        error: error instanceof Error ? error.message : 'Gagal memperbarui catatan makanan.',
      }
    }
  }

  const handleDeleteFood = async (id) => {
    try {
      const hasil = await hapusMakananApi(id)
      setDaftarMakanan((sebelumnya) => sebelumnya.filter((item) => item.id !== id))
      setErrorBackend('')
      return { ok: true, message: hasil?.message }
    } catch (error) {
      return {
        ok: false,
        error: error instanceof Error ? error.message : 'Gagal menghapus catatan makanan.',
      }
    }
  }

  const handleAddAktivitas = (dataAktivitas) => {
    const itemBaru = buatAktivitas({
      id: Date.now(),
      waktu: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
      ...dataAktivitas,
    })
    setDaftarAktivitas((sebelumnya) => [itemBaru, ...sebelumnya])
  }

  const handleHapusAktivitas = (id) => {
    setDaftarAktivitas((sebelumnya) => sebelumnya.filter((item) => item.id !== id))
  }

  const handleSimpanTarget = (targetBaru, profilBaru) => {
    if (profilBaru) {
      setProfil(profilBaru)
      simpanProfil(profilBaru)
    }
    setTarget(targetBaru)
  }

  const totalKaloriTerbakar = daftarAktivitas.reduce((total, item) => total + item.kalori, 0)

  const renderHalaman = () => {
    switch (activePage) {
      case 'log':
        return (
          <LogMakananPage
            daftarMakanan={daftarMakanan}
            target={target}
            onAddFood={handleAddFood}
            onUpdateFood={handleUpdateFood}
            onDeleteFood={handleDeleteFood}
            sedangMemuat={sedangMemuatMakanan}
            errorBackend={errorBackend}
            onMuatUlang={muatMakananDariBackend}
          />
        )

      case 'aktivitas':
        return (
          <AktivitasPage
            daftarAktivitas={daftarAktivitas}
            beratBadan={profil.beratSaatIni}
            onAddAktivitas={handleAddAktivitas}
            onHapusAktivitas={handleHapusAktivitas}
          />
        )

      case 'rekomendasi':
        return <RekomendasiPage daftarMakanan={daftarMakanan} target={target} onAddFood={handleAddFood} />

      case 'kalkulator':
        return (
          <KalkulatorPage
            key={`${profil.gender}-${profil.usia}-${profil.tinggiBadan}-${profil.beratSaatIni}-${profil.aktivitas}-${profil.goal}`}
            profil={profil}
            onTerapkanTarget={handleSimpanTarget}
          />
        )

      case 'dashboard':
      default:
        return (
          <DashboardPage
            daftarMakanan={daftarMakanan}
            target={target}
            profil={profil}
            hariIni={hariIni}
            gelasAir={gelasAir}
            onUbahAir={setGelasAir}
            onNavigate={setActivePage}
            totalKaloriTerbakar={totalKaloriTerbakar}
          />
        )
    }
  }

  if (layarAktif === 'landing') {
    return (
      <LandingPage
        isLight={isLight}
        onToggleTheme={() => setIsLight((s) => !s)}
        onBukaLogin={() => setLayarAktif('login')}
        onLangsungMasuk={() => setLayarAktif('app')}
        tahun={hariIni.getFullYear()}
      />
    )
  }

  if (layarAktif === 'login') {
    return (
      <LoginPage
        onLogin={() => setLayarAktif('app')}
        onKembaliKeLanding={() => setLayarAktif('landing')}
      />
    )
  }

  return (
    <div className="relative flex h-dvh overflow-hidden bg-canvas font-sans text-fg transition-colors duration-300">
      {/* Cahaya ambient tipis agar kaca (backdrop-blur) punya sesuatu untuk dibiaskan */}
      <div className="pointer-events-none fixed inset-0" aria-hidden="true">
        <div className="absolute -left-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-emerald-500/[0.08] blur-3xl" />
        <div className="absolute -bottom-48 right-0 h-[36rem] w-[36rem] rounded-full bg-sky-500/[0.07] blur-3xl" />
      </div>

      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
        targetKalori={target.kalori}
        onBukaTarget={() => setPanelTargetTerbuka(true)}
        onLogout={() => setLayarAktif('login')}
        mobileTerbuka={menuMobileTerbuka}
        onTutupMobile={() => setMenuMobileTerbuka(false)}
      />

      <div className="relative flex min-w-0 flex-1 flex-col overflow-y-auto">
        <Header
          activePage={activePage}
          hariIni={hariIni}
          isLight={isLight}
          onToggleTheme={() => setIsLight((s) => !s)}
          targetKalori={target.kalori}
          onBukaTarget={() => setPanelTargetTerbuka(true)}
          profil={profil}
          onBukaMenuMobile={() => setMenuMobileTerbuka(true)}
        />

        <main className="min-h-[calc(100dvh-4rem)] w-full flex-1 p-4 sm:p-6 lg:p-8">{renderHalaman()}</main>
      </div>

      <TargetPanel
        terbuka={panelTargetTerbuka}
        target={target}
        profil={profil}
        onSimpan={handleSimpanTarget}
        onTutup={() => setPanelTargetTerbuka(false)}
      />
    </div>
  )
}
