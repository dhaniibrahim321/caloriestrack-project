# CaloriesTrack — Aplikasi Pelacak Kalori, Nutrisi & Aktivitas Harian

**CaloriesTrack** adalah aplikasi web fullstack untuk memantau asupan kalori harian, keseimbangan makronutrisi (karbohidrat, protein, lemak), hidrasi air (standar WHO 35 ml/kg BB), aktivitas olahraga (estimasi kalori METs), rekomendasi menu Nusantara, serta kalkulator biometrik klinis (Mifflin-St Jeor BMR/TDEE & IMT Asia-Pasifik).

Proyek ini dikembangkan bertahap sebagai aplikasi fullstack:
- **Frontend:** React + Vite + Tailwind CSS v4 (`caloriestrack-frontend/`) dengan struktur Clean Architecture (*Domain, Application, Infrastructure, Pages, Components*).
- **Backend (Bab 9):** NestJS + TypeScript (`caloriestrack-backend/`) mengikuti struktur **MVC** (*Entity, DTO, Service, Controller*) dengan validasi global `class-validator` dan penanganan exception bawaan NestJS.

---

## Struktur Direktori

```text
caloriestrack-project/
├── caloriestrack-backend/     # Backend REST API NestJS (MVC + CRUD In-Memory)
│   ├── src/
│   │   ├── makanan/
│   │   │   ├── dto/           # CreateMakananDto & UpdateMakananDto (class-validator)
│   │   │   ├── entities/      # Entity Makanan (9 field, tipe data bervariasi)
│   │   │   ├── makanan.controller.ts
│   │   │   ├── makanan.service.ts
│   │   │   └── makanan.module.ts
│   │   ├── app.module.ts
│   │   └── main.ts            # Global ValidationPipe & CORS
│   └── test-api.http          # Pengujian REST Client (semua method & error)
├── caloriestrack-frontend/    # Frontend React + Vite + Tailwind CSS v4
│   └── src/
│       ├── domain/            # Entitas murni (Makanan, Aktivitas, Profil, Menu)
│       ├── application/       # Rumus klinis nutrisi & logika rekomendasi
│       ├── infrastructure/    # Adapter REST API (makananApi.js) & localStorage
│       ├── pages/             # Landing, Login, Dashboard, Log Makanan, Aktivitas, Rekomendasi, Kalkulator
│       └── components/        # Komponen UI reusable
└── docs/
    └── screenshots/           # Lampiran screenshot setiap tahapan pengerjaan
```

---

## Data Utama Backend: Entity `Makanan`

Resource `makanan` dibuat menggunakan Nest CLI (`nest g resource makanan`) dengan 9 field bertipe data bervariasi:

| Field | Tipe Data | Keterangan |
| :--- | :--- | :--- |
| `id` | `number` | ID unik auto-increment |
| `nama` | `string` | Nama makanan (min. 2 karakter) |
| `kalori` | `number` | Total energi dalam kcal (`0` – `5000`) |
| `protein` | `number` | Kandungan protein dalam gram (`>= 0`) |
| `karbo` | `number` | Kandungan karbohidrat dalam gram (`>= 0`) |
| `lemak` | `number` | Kandungan lemak dalam gram (`>= 0`) |
| `waktuMakan` | `'Sarapan' \| 'Makan Siang' \| 'Makan Malam' \| 'Camilan'` | Kategori waktu makan |
| `tanggal` | `string` (ISO Date `YYYY-MM-DD`) | Tanggal pencatatan makanan |
| `sehat` | `boolean` | Penanda makanan sehat / minim proses |

---

## Daftar Endpoint REST API (`/makanan`)

| Method | Endpoint | Deskripsi | Status Sukses |
| :--- | :--- | :--- | :---: |
| `GET` | `/makanan` | Mengambil seluruh daftar catatan makanan | `200 OK` |
| `GET` | `/makanan/:id` | Mengambil detail 1 catatan makanan berdasarkan ID | `200 OK` |
| `POST` | `/makanan` | Menambah catatan makanan baru (tervalidasi DTO) | `201 Created` |
| `PATCH` | `/makanan/:id` | Mengubah sebagian/seluruh data makanan berdasarkan ID | `200 OK` |
| `DELETE` | `/makanan/:id` | Menghapus catatan makanan berdasarkan ID | `200 OK` |

### Validasi DTO Global & Penanganan Error
- **Global `ValidationPipe`** (`whitelist: true`, `forbidNonWhitelisted: true`, `transform: true`) dengan `class-validator`: `@IsString`, `@MinLength`, `@IsNumber`, `@Min`, `@Max`, `@IsIn`, `@IsOptional`, `@IsDateString`, `@IsBoolean`.
- **`NotFoundException` (`404`)**: Saat ID makanan tidak ditemukan (`GET /:id`, `PATCH /:id`, `DELETE /:id`).
- **`ConflictException` (`409`)**: Saat mencatat/mengubah makanan dengan kombinasi `nama`, `waktuMakan`, dan `tanggal` yang sama persis (duplikat).
- **`BadRequestException` (`400`)**: Saat `kalori === 0` padahal total makronutrisi (`protein + karbo + lemak`) > `0`, atau saat validasi DTO gagal.

---

## Cara Menjalankan Proyek

### 1. Jalankan Backend NestJS (Port `3000`)
```bash
cd caloriestrack-backend
npm install --legacy-peer-deps
npm run start:dev
```
Backend aktif di `http://localhost:3000`. Pengujian endpoint dapat langsung dilakukan lewat file `caloriestrack-backend/test-api.http` (ekstensi REST Client VS Code).

### 2. Jalankan Frontend React (Port `5173`)
Buka terminal baru:
```bash
cd caloriestrack-frontend
npm install
npm run dev
```
Buka browser di `http://localhost:5173` → masuk ke Dashboard → buka menu **Log Makanan** untuk mencoba alur CRUD penuh (Tambah, Ubah, Hapus) yang langsung terhubung ke backend NestJS.

---

## Lampiran Screenshot Tahapan (Bab 9)

Seluruh dokumentasi screenshot (16 gambar) tersimpan di folder [`docs/screenshots/`](./docs/screenshots/):

### 1. Setup NestJS & Generate Resource `makanan`
- **Server NestJS berjalan & 5 route `/makanan` terdaftar (`npm run start:dev`)**
  ![Setup NestJS](./docs/screenshots/setup-nestjs.png)
- **Verifikasi endpoint root `http://localhost:3000` (`Hello World!`)**
  ![Hello World NestJS](./docs/screenshots/setup-nestjs02.png)
- **Struktur folder hasil `nest g resource makanan` (`src/makanan/`)**
  ![Generate Resource](./docs/screenshots/generate-resource.png)
- **Implementasi DTO Validasi (`create-makanan.dto.ts` dengan `class-validator`)**
  ![DTO Validasi](./docs/screenshots/generate-resource02.png)

### 2. Uji Seluruh Endpoint Backend via REST Client (`test-api.http`)
- **GET `/makanan` — Ambil semua data makanan (`200 OK`)**
  ![GET Semua Makanan](./docs/screenshots/get-data-makanan.png)
- **GET `/makanan/1` — Ambil detail makanan by ID (`200 OK`)**
  ![GET Detail Makanan](./docs/screenshots/get-detail-makanan.png)
- **POST `/makanan` — Tambah makanan baru (`201 Created`)**
  ![POST Tambah Makanan](./docs/screenshots/tambah-data-makanan.png)
- **PATCH `/makanan/1` — Ubah data makanan (`200 OK`)**
  ![PATCH Ubah Makanan](./docs/screenshots/ubah-data-makanan.png)
- **DELETE `/makanan/4` — Hapus data makanan (`200 OK`)**
  ![DELETE Hapus Makanan](./docs/screenshots/hapus-data-makanan.png)

### 3. Uji Validasi Global & Penanganan Error (Exception NestJS)
- **Error Validasi DTO — `ValidationPipe` Global (`400 Bad Request`)**
  ![Error Validasi DTO](./docs/screenshots/eror-validasi-dto.png)
- **Error Logika Gizi — `BadRequestException` (`400 Bad Request`)**
  ![Error Logika Gizi](./docs/screenshots/eror-logika-gizi.png)
- **Error Data Duplikat — `ConflictException` (`409 Conflict`)**
  ![Error Duplikat](./docs/screenshots/eror-duplikat.png)
- **Error Data Tidak Ditemukan — `NotFoundException` (`404 Not Found`)**
  ![Error Not Found](./docs/screenshots/eror-data-takditemukan.png)

### 4. Integrasi Fullstack Backend ↔ Frontend (`localhost:5173`)
- **Alur Tambah Data (`POST /makanan`)**
  ![Frontend Create](./docs/screenshots/frontend-create.png)
- **Alur Ubah Data (`PATCH /makanan/:id`)**
  ![Frontend Update](./docs/screenshots/frontend-update.png)
- **Alur Hapus Data (`DELETE /makanan/:id`)**
  ![Frontend Delete](./docs/screenshots/frontend-delete.png)
