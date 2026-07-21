# Setup Project: ElysiaJS + Drizzle + MySQL

Dokumen ini berisi rencana tingkat tinggi (high-level) untuk melakukan inisialisasi project backend baru. Panduan ini ditujukan bagi programmer atau model AI untuk mengimplementasikan setup awal.

## 1. Inisialisasi Project
- Inisialisasi project baru di dalam folder ini menggunakan **Bun** dengan template **ElysiaJS**.
- Pastikan project memiliki `package.json` standar dan titik masuk utama (contoh: `src/index.ts`).

## 2. Instalasi Dependency
Gunakan Bun untuk menginstal teknologi inti berikut:
- **Framework:** `elysia`
- **ORM:** `drizzle-orm`
- **Database Driver:** `mysql2`
- **Migration Tool (Dev):** `drizzle-kit`

## 3. Konfigurasi Database & Environment
- Buat file `.env` untuk menyimpan connection string database MySQL.
- Buat file konfigurasi database (contoh: `src/db/index.ts`) untuk menginisialisasi koneksi `mysql2` dan mengatur instance **Drizzle ORM**.
- Buat file `drizzle.config.ts` di root direktori agar `drizzle-kit` mengetahui letak skema dan kredensial database.

## 4. Definisi Skema
- Buat file skema database (contoh: `src/db/schema.ts`).
- Definisikan satu tabel contoh awal (misalnya tabel `users`) menggunakan sintaks skema MySQL dari Drizzle untuk memastikan ORM berjalan dengan baik.

## 5. Integrasi API
- Konfigurasikan server utama Elysia.
- Tambahkan endpoint health-check dasar (contoh: `GET /`).
- Tambahkan endpoint contoh (contoh: `GET /users`) yang berinteraksi dengan database melalui Drizzle ORM untuk mengambil data dari tabel contoh tersebut.

## 6. Script NPM / Bun
Tambahkan perintah berikut ke dalam `package.json` untuk mempermudah pengembangan:
- `dev`: Perintah untuk menjalankan server Elysia dalam mode watch/development.
- `db:generate`: Perintah untuk membuat file migrasi Drizzle.
- `db:push`: Perintah untuk mem-push perubahan skema secara langsung ke database MySQL.
