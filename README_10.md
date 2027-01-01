# CaloriesTrack — Dokumentasi Bab 10 (REST API + PostgreSQL + Prisma ORM)

> Kembali ke indeks utama: **[README.md](./README.md)** | Dokumentasi sebelumnya: **[README_09.md](./README_09.md)**

Pada **Bab 10**, backend REST API NestJS **CaloriesTrack** dihubungkan secara permanen ke basis data **PostgreSQL** (`caloriestrack_db`) menggunakan **Prisma ORM**, menggantikan penyimpanan array in-memory Bab 9 **tanpa mengubah 1 baris pun pada 5 endpoint CRUD di `MakananController`**, dilengkapi endpoint query lanjutan Prisma (`count`, `where`, `aggregate`, `groupBy`) serta peningkatan tampilan responsif **Mobile** (Hamburger Menu & Slide-in Drawer).

---

## Ringkasan Implementasi Bab 10

1. **Basis Data PostgreSQL Lokal:** Membuat database `caloriestrack_db` di PostgreSQL 19 (pgAdmin 4) dengan koneksi aman melalui `.env` (dikecualikan di `.gitignore`, disediakan template `.env.example`).
2. **Schema & Migrasi Prisma (`prisma/schema.prisma`):** Model `Makanan` (`id`, `nama`, `kalori`, `protein`, `karbo`, `lemak`, `waktuMakan`, `tanggal`, `sehat`, `createdAt`, `updatedAt`) dimigrasikan melalui `npx prisma migrate dev --name init_makanan`.
3. **`PrismaService` & `MakananService`:** Provider global `PrismaService` (`src/prisma/prisma.service.ts`) di-inject ke `MakananService` untuk seluruh operasi CRUD (`create`, `findMany`, `findUnique`, `update`, `delete`) **tanpa mengubah kode `MakananController`**.
4. **Persistensi Permanen:** Data terbukti tetap tersimpan di tabel `Makanan` PostgreSQL setelah server backend dimatikan dan dinyalakan kembali.
5. **Query Lanjutan Prisma (Nilai Tambah Poin 6):**
   - `GET /makanan/statistik` — agregasi `count`, `where: { sehat: true }`, `aggregate` (`_sum` & `_avg`), dan `groupBy` per `waktuMakan`.
   - `GET /makanan/statistik/filter?waktuMakan=...&sehat=...&cari=...` — filter dinamis menggunakan klausul `where`.
6. **Responsivitas Frontend Desktop & Mobile:** Menambahkan tombol Hamburger & Mobile Slide-in Drawer pada layar kecil (`< 1024px`) serta tata letak kartu adaptif agar nyaman digunakan di layar smartphone.

---

## Lampiran Screenshot Tahapan (Bab 10 — 10 Gambar)

Seluruh file gambar tersimpan di folder [`docs/screenshots/bab10/`](./docs/screenshots/bab10/):

### 1. Setup Database PostgreSQL & Schema Prisma
- **Database `caloriestrack_db` di PostgreSQL (pgAdmin 4)**
  ![Database PostgreSQL](./docs/screenshots/bab10/01-database-postgresql.png)
- **Rancangan Model `Makanan` pada `prisma/schema.prisma`**
  ![Prisma Schema](./docs/screenshots/bab10/02-prisma-schema.png)

### 2. Migrasi Awal & Pembentukan Tabel
- **Eksekusi `npx prisma migrate dev --name init_makanan`**
  ![Prisma Migrate](./docs/screenshots/bab10/03-prisma-migrate.png)
- **Tabel `Makanan` terbentuk di PostgreSQL (Prisma Studio)**
  ![Tabel PostgreSQL](./docs/screenshots/bab10/04-tabel-postgresql.png)

### 3. Implementasi `PrismaService` & Integrasi `MakananService`
- **`MakananService` menggunakan `this.prisma.makanan` (tanpa mengubah `MakananController` CRUD)**
  ![Prisma Service](./docs/screenshots/bab10/05-prisma-service.png)

### 4. Uji CRUD Permanen (Data Tetap Ada Setelah Restart) & Query Lanjutan
- **Uji CRUD (`POST /makanan` → `201 Created`) tersimpan ke PostgreSQL**
  ![REST CRUD Prisma](./docs/screenshots/bab10/06-rest-crud-prisma.png)
- **Bukti Persistensi Data Setelah Server Backend Di-Restart (`GET /makanan` → `200 OK`)**
  ![Bukti Permanen Restart](./docs/screenshots/bab10/07-bukti-permanen-restart.png)
- **Query Lanjutan Prisma (`GET /makanan/statistik` — `count`, `where`, `aggregate`, `groupBy`)**
  ![Query Lanjutan Prisma](./docs/screenshots/bab10/08-query-lanjutan.png)

### 5. Tampilan Aplikasi Desktop & Mobile Terhubung ke PostgreSQL
- **Tampilan Desktop (`localhost:5173`)**
  ![Tampilan Desktop](./docs/screenshots/bab10/09-tampilan-desktop.png)
- **Tampilan Mobile Responsif (Hamburger Menu & Layout Mobile)**
  ![Tampilan Mobile](./docs/screenshots/bab10/10-tampilan-mobile.png)
