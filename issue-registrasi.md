## Deskripsi
Tugas ini bertujuan untuk membuat tabel `users` pada database dan membangun API endpoint untuk registrasi user baru menggunakan Elysia JS. Panduan ini dirancang secara terstruktur agar mudah diikuti langkah demi langkah oleh Junior Programmer atau AI Assistant (AI Coding Agent).

---

## 1. Spesifikasi Database
Buat tabel dengan nama `users` dengan struktur sebagai berikut:

| Kolom | Tipe Data | Keterangan |
| :--- | :--- | :--- |
| `id` | Integer | Primary Key, Auto Increment |
| `name` | VARCHAR(255) | Not Null |
| `email` | VARCHAR(255) | Not Null, Unique Index |
| `password` | VARCHAR(255) | Not Null (Harus di-hash menggunakan **bcrypt**) |
| `created_at` | Timestamp | Default `CURRENT_TIMESTAMP` |

---

## 2. Spesifikasi API Endpoint
- **Endpoint:** `POST /api/users`
- **Tujuan:** Mendaftarkan pengguna baru ke dalam sistem.

### Request Body (JSON)
```json
{
  "name": "Eko",
  "email": "eko@localhost",
  "password": "rahasia"
}
```

### Response Body - Success (HTTP Status 200/201)
```json
{
  "data": "OK"
}
```

### Response Body - Error (HTTP Status 400/409 - Bad Request / Conflict)
*Kondisi: Jika email yang dikirimkan sudah ada di database.*
```json
{
  "errors": "email sudah digunakan"
}
```

---

## 3. Konvensi Struktur Folder dan File
Gunakan arsitektur pemisahan *concern* (Routing vs Business Logic). Pastikan kode diletakkan sesuai dengan struktur berikut di dalam folder `src/`:

```text
src/
├── routes/
│   └── users-route.ts      (Khusus berisi definisi endpoint dan validasi payload Elysia JS)
├── services/
│   └── users-service.ts    (Khusus berisi business logic, hashing, dan query ke database)
```

---

## 4. Tahapan Implementasi (Step-by-Step Guide)

Silakan ikuti dan centang (`[x]`) tahapan berikut saat melakukan implementasi kode:

- [ ] **Langkah 1: Migrasi / Persiapan Database**
  - Buat tabel `users` di database sesuai skema pada poin 1.
  - Pastikan kolom `email` diatur sebagai `UNIQUE` untuk mencegah duplikasi di level database.

- [ ] **Langkah 2: Pembuatan Business Logic (`src/services/users-service.ts`)**
  - Buat file `users-service.ts` di dalam folder `services`.
  - Buat fungsi `registerUser(payload)` yang menerima parameter `name`, `email`, dan `password`.
  - **Pengecekan Duplikasi:** Query ke database untuk mencari user dengan email tersebut.
    - Jika email ditemukan (sudah ada): Lempar error (Throw Exception) dengan pesan `"email sudah digunakan"`.
  - **Hashing Password:** Jika email belum terdaftar, gunakan library `bcrypt` (atau `bun:password` bawaan Bun jika didukung) untuk meng-hash password dari request.
  - **Penyimpanan:** Insert `name`, `email`, dan `hashedPassword` ke database.
  - Kembalikan nilai `{"data": "OK"}`.

- [ ] **Langkah 3: Pembuatan Routing (`src/routes/users-route.ts`)**
  - Buat file `users-route.ts` di dalam folder `routes`.
  - Import `Elysia` dan service yang baru saja dibuat (`users-service.ts`).
  - Definisikan route `app.post('/api/users', handler)`.
  - Di dalam handler, tangkap `body` request. Panggil fungsi `registerUser` dari service.
  - Tambahkan blok `try-catch` (atau mekanisme *error handling* Elysia) untuk menangkap error dari service.
  - Pastikan mengembalikan HTTP status dan format JSON error yang sesuai jika pendaftaran gagal.

- [ ] **Langkah 4: Registrasi Route di File Utama**
  - Buka file *entry point* utama aplikasi Elysia kamu (biasanya `src/index.ts` atau `src/main.ts`).
  - Import `users-route.ts`.
  - Daftarkan route tersebut ke instance utama Elysia menggunakan metode `.use()`.

- [ ] **Langkah 5: Pengujian (Testing)**
  - Jalankan server lokal.
  - Gunakan HTTP Client (seperti Postman, Insomnia, atau Thunder Client) untuk menguji endpoint.
  - **Test Case 1 (Sukses):** Kirim data baru, pastikan menerima respons `{"data": "OK"}` dan data masuk ke database dengan password ter-hash.
  - **Test Case 2 (Gagal):** Kirim data yang sama lagi, pastikan menerima respons error `{"errors": "email sudah digunakan"}`.
