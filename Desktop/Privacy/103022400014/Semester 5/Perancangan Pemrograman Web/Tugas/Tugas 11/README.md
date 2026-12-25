# FloraCek — Katalog Tanaman & Cek Ketersediaan

Aplikasi web fullstack untuk mengelola katalog tanaman dan memantau status ketersediaan stok tanaman (**Tersedia** / **Habis**) secara permanen menggunakan **PostgreSQL** dan **Prisma ORM**.

## Teknologi yang Digunakan

- **Backend**: NestJS v12, TypeScript, Prisma ORM v7 (`@prisma/adapter-pg`)
- **Database**: PostgreSQL 18
- **Frontend**: React 19, Vite, Tailwind CSS v4, Lucide Icons

## Struktur Proyek

```text
Tugas 11/
├── backend/                  # REST API NestJS + Prisma + PostgreSQL
│   ├── prisma/
│   │   ├── migrations/       # File migrasi database
│   │   └── schema.prisma     # Definisi model Tanaman
│   ├── prisma7.config.ts     # Konfigurasi Prisma 7
│   ├── .env.example          # Contoh environment variable
│   └── src/
│       ├── prisma/           # PrismaModule & PrismaService
│       └── tanaman/          # Controller, Service, DTO katalog tanaman
├── frontend/                 # Aplikasi React + Tailwind CSS
│   └── src/
│       ├── api/              # Helper fetch ke REST API
│       └── components/       # PlantCard & PlantFormModal
└── docs/
    └── screenshots/          # Dokumentasi screenshot tahapan & UI
```

## Cara Menjalankan Proyek

### 1. Setup Database & Backend
1. Pastikan PostgreSQL lokal berjalan dan buat database bernama `tugas_11`.
2. Masuk ke folder `backend` dan salin `.env.example` menjadi `.env`, lalu sesuaikan password PostgreSQL pada `DATABASE_URL`:
   ```env
   DATABASE_URL="postgresql://postgres:PASSWORD_KAMU@localhost:5432/tugas_11?schema=public"
   PORT=3000
   ```
3. Install dependencies, jalankan migrasi, dan generate Prisma Client:
   ```powershell
   cd backend
   npm install
   npx prisma migrate dev
   npx prisma generate
   ```
4. Jalankan server backend:
   ```powershell
   npm run start:dev
   ```
   Backend berjalan di `http://localhost:3000`.

### 2. Setup & Jalankan Frontend
1. Buka terminal baru, masuk ke folder `frontend`:
   ```powershell
   cd frontend
   npm install
   npm run dev
   ```
2. Buka browser ke URL yang tampil di terminal (default `http://localhost:5173`).

## Daftar Endpoint REST API

| Method | Endpoint | Deskripsi |
| --- | --- | --- |
| `POST` | `/tanaman` | Menambah data tanaman baru |
| `GET` | `/tanaman` | Mengambil semua tanaman (mendukung query `?search=`, `?kategori=`, `?tersedia=true\|false`) |
| `GET` | `/tanaman/stats` | Query lanjutan: statistik total jenis, jumlah tersedia, habis, total stok, dan rincian per kategori |
| `GET` | `/tanaman/:id` | Mengambil detail satu tanaman berdasarkan `id` |
| `PATCH` | `/tanaman/:id` | Memperbarui data tanaman / status ketersediaan |
| `DELETE` | `/tanaman/:id` | Menghapus tanaman berdasarkan `id` |

## Dokumentasi Screenshot

Simpan hasil screenshot ke folder `docs/screenshots/`, lalu sesuaikan nama file di bawah ini:

### 1. Setup Database PostgreSQL & Migrasi Prisma
- Pembuatan database `tugas_11` di pgAdmin 4: `docs/screenshots/01-database-pgadmin.png`
- Hasil `npx prisma migrate dev --name init` & tabel `Tanaman`: `docs/screenshots/02-prisma-migrate.png`

### 2. Pengujian REST API (CRUD, Query Lanjutan & Persistensi)
- Uji `POST`, `GET`, `PATCH`, `DELETE`, dan `GET /tanaman/stats` di Postman: `docs/screenshots/03-postman-crud.png`
- Uji data tetap ada setelah server di-restart: `docs/screenshots/04-persistensi-restart.png`

### 3. Tampilan Aplikasi Web (Desktop & Mobile)
- Tampilan Desktop: `docs/screenshots/05-tampilan-desktop.png`
- Tampilan Mobile (DevTools Responsive): `docs/screenshots/06-tampilan-mobile.png`

Tugas Minggu 12
### Hasil Unit Test
![Hasil unit test](docs/screenshots/Hasil%20npm%20test,%20Tugas%2012.png)

### Lighthouse Sebelum Optimisasi
![Mobile](docs/screenshots/Hasil%20Light%20House%20Mobile,%20Tugas%2012.png)
![Desktop](docs/screenshots/Hasil%20Light%20House%20Desktop,%20Tugas%202.png)

### Lighthouse Sesudah Optimisasi
![Mobile](docs/screenshots/Hasil%20Light%20House%20Mobile%20After%20Add%20Code,%20Tugas%2012.png)
![Desktop](docs/screenshots/Hasil%20Light%20House%20Desktop%20After%20Add%20Code,%20Tugas%2012.png)