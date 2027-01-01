# CaloriesTrack — Dokumentasi Bab 9 (NestJS Dasar + Struktur MVC)

> Kembali ke indeks utama: **[README.md](./README.md)** | Lanjut ke Bab 10: **[README_10.md](./README_10.md)**

Pada **Bab 9**, fondasi backend REST API untuk proyek fullstack **CaloriesTrack** dibangun menggunakan **NestJS** mengikuti pola arsitektur **MVC** (*Entity, DTO, Service, Controller*) dengan penyimpanan awal in-memory array, validasi global `class-validator`, penanganan 3 exception bawaan NestJS, dan integrasi CRUD penuh ke frontend React.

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

## Endpoint REST API & Penanganan Error

| Method | Endpoint | Deskripsi | Status Sukses |
| :--- | :--- | :--- | :---: |
| `GET` | `/makanan` | Mengambil seluruh daftar catatan makanan | `200 OK` |
| `GET` | `/makanan/:id` | Mengambil detail 1 catatan makanan berdasarkan ID | `200 OK` |
| `POST` | `/makanan` | Menambah catatan makanan baru (tervalidasi DTO) | `201 Created` |
| `PATCH` | `/makanan/:id` | Mengubah sebagian/seluruh data makanan berdasarkan ID | `200 OK` |
| `DELETE` | `/makanan/:id` | Menghapus catatan makanan berdasarkan ID | `200 OK` |

- **Global `ValidationPipe`** (`whitelist`, `forbidNonWhitelisted`, `transform`) dengan 9 decorator `class-validator`.
- **`NotFoundException` (`404`)**, **`ConflictException` (`409`)**, dan **`BadRequestException` (`400`)**.

---

## Lampiran Screenshot Tahapan (Bab 9 — 16 Gambar)

Seluruh file gambar tersimpan di folder [`docs/screenshots/`](./docs/screenshots/):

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
