# CaloriesTrack — Aplikasi Pelacak Kalori, Nutrisi & Aktivitas Harian

**CaloriesTrack** adalah aplikasi web fullstack untuk memantau asupan kalori harian, keseimbangan makronutrisi (karbohidrat, protein, lemak), hidrasi air (standar WHO 35 ml/kg BB), aktivitas olahraga (estimasi kalori METs), rekomendasi menu Nusantara, serta kalkulator biometrik klinis (Mifflin-St Jeor BMR/TDEE & IMT Asia-Pasifik).

---

## Dokumentasi & Lampiran Screenshot per Bab

Agar halaman utama tetap ringkas dan mudah diperiksa, dokumentasi detail serta seluruh lampiran screenshot dipisahkan per pertemuan:

| Pertemuan | Topik | Dokumentasi & Lampiran Screenshot |
| :---: | :--- | :--- |
| **Bab 9** | NestJS Dasar + Struktur MVC (In-Memory CRUD & Validasi) | **[Buka README_09.md (16 Screenshot)](./README_09.md)** |
| **Bab 10** | REST API + PostgreSQL + ORM (Prisma) + Responsif Desktop & Mobile | **[Buka README_10.md (10 Screenshot)](./README_10.md)** |

---

## Tech Stack

- **Frontend (`caloriestrack-frontend/`):** React, Vite, Tailwind CSS v4, Lucide Icons, Clean Architecture (*Domain, Application, Infrastructure, Pages, Components*), responsif Desktop & Mobile (Hamburger Menu & Slide-in Drawer).
- **Backend (`caloriestrack-backend/`):** NestJS, TypeScript, `class-validator`, `class-transformer`, **PostgreSQL**, dan **Prisma ORM**.

---

## Struktur Direktori

```text
caloriestrack-project/
├── caloriestrack-backend/             # Backend REST API NestJS + PostgreSQL + Prisma ORM
│   ├── prisma/
│   │   ├── migrations/                # Riwayat migrasi database PostgreSQL
│   │   └── schema.prisma              # Model Prisma: Makanan
│   ├── src/
│   │   ├── prisma/                    # Global PrismaModule & PrismaService
│   │   ├── makanan/                   # MVC Resource: Entity, DTO, Service, Controller, Statistik
│   │   ├── app.module.ts
│   │   └── main.ts                    # Global ValidationPipe & CORS
│   ├── .env.example                   # Template koneksi DATABASE_URL PostgreSQL
│   └── test-api.http                  # File uji REST Client
├── caloriestrack-frontend/            # Frontend React + Vite + Tailwind CSS v4
│   └── src/
│       ├── domain/                    # Entitas murni (Makanan, Aktivitas, Profil, Menu)
│       ├── application/               # Rumus klinis nutrisi & logika rekomendasi
│       ├── infrastructure/            # Adapter REST API (makananApi.js) & localStorage
│       ├── pages/                     # Landing, Login, Dashboard, Log Makanan, Aktivitas, Rekomendasi, Kalkulator
│       └── components/                # Komponen UI reusable (Header, Sidebar Drawer, dll.)
├── docs/
│   └── screenshots/                   # Lampiran screenshot Bab 9 & Bab 10 (`bab10/`)
├── README.md                          # Indeks utama proyek fullstack
├── README_09.md                       # Laporan & 16 Screenshot Bab 9
└── README_10.md                       # Laporan & 10 Screenshot Bab 10
```

---

## Cara Menjalankan Proyek

### 1. Backend NestJS + PostgreSQL (Port `3000`)
Buat database `caloriestrack_db` di PostgreSQL lokal, lalu jalankan:
```bash
cd caloriestrack-backend
npm install --legacy-peer-deps
cp .env.example .env
# Edit .env dan isi DATABASE_URL sesuai kredensial PostgreSQL lokal Anda
npx prisma migrate dev --name init_makanan
npm run start:dev
```

### 2. Frontend React Vite (Port `5173`)
Buka terminal baru:
```bash
cd caloriestrack-frontend
npm install
npm run dev
```
Akses aplikasi di `http://localhost:5173`.
