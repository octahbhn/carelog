# CareLog

### Sistem Informasi Pencatatan Pemeriksaan Posyandu RW 03 Kelurahan Made

CareLog adalah aplikasi web pencatatan pemeriksaan kesehatan Posyandu
yang dirancang untuk membantu Kader Posyandu RW 03, Kelurahan Made,
Surabaya mengelola data warga dan pemeriksaan secara terstruktur.
Aplikasi menggunakan pendekatan **profile-centric**: identitas warga
disimpan sebagai profil, kemudian kader mencatat pemeriksaan setiap
periode melalui logbook.

Aplikasi berfokus pada kebutuhan **Kader Posyandu** dan dikembangkan
menggunakan React, Node.js, Express.js, serta PostgreSQL.

------------------------------------------------------------------------

## Fitur Aplikasi

### Autentikasi Kader

-   Registrasi akun menggunakan email, kata sandi, dan kode registrasi
    Posyandu.
-   Login, pemeriksaan sesi, refresh token, dan logout.
-   Proteksi halaman serta endpoint privat.

### Dashboard Kader

-   Ringkasan jumlah warga terdaftar.
-   Rincian warga berdasarkan kategori.
-   Jumlah dan persentase warga yang sudah atau belum diperiksa.
-   Aktivitas pemeriksaan terkini.

### Pengelolaan Data Warga

-   Menambah, mencari, memfilter, dan melihat detail warga.
-   Pencarian berdasarkan nama atau NIK.
-   Pagination dan validasi duplikasi NIK.

### Profil dan Riwayat Pemeriksaan

-   Informasi profil dan umur otomatis.
-   Status pemeriksaan bulan berjalan.
-   Riwayat dan detail pemeriksaan berdasarkan periode.
-   Grafik tren data kesehatan.

### Pencatatan Pemeriksaan

-   Pencatatan pemeriksaan berdasarkan kategori Bayi/Balita, Remaja,
    Usia Produktif, dan Lansia.
-   Form bertahap sesuai kategori.
-   Validasi kewajaran input dan peringatan perubahan data.
-   Pencegahan pemeriksaan ganda pada periode yang sama.

### Logbook

-   Rekap pemeriksaan bulanan.
-   Filter bulan, tahun, dan kategori.
-   Daftar warga sudah diperiksa dan belum hadir.
-   Rekap pemeriksaan tahunan.

------------------------------------------------------------------------

## Teknologi

  Bagian               Teknologi
  -------------------- ----------------------------------
  Frontend             React, Vite, React Router
  State Management     Redux Toolkit
  HTTP Client          Axios
  Styling              Tailwind CSS
  Icons                lucide-react
  Grafik               Recharts
  Backend              Node.js, Express.js
  Database             PostgreSQL, node-postgres (`pg`)
  Authentication       JWT, HTTP-only Cookie
  Password Hashing     bcrypt
  Pengujian Frontend   Vitest, React Testing Library
  Pengujian Backend    Node.js Test Runner
  Pengujian API        Postman

------------------------------------------------------------------------

## Struktur Repository

``` text
CareLog/
├── client/
│   ├── src/
│   │   ├── app/
│   │   ├── services/
│   │   ├── features/
│   │   │   ├── auth/
│   │   │   ├── warga/
│   │   │   ├── pemeriksaan/
│   │   │   ├── dashboard/
│   │   │   └── logbook/
│   │   ├── components/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── router/
│   │   ├── hooks/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── db/
│   │   ├── middleware/
│   │   ├── utils/
│   │   ├── controllers/
│   │   ├── routes/
│   │   └── index.js
│   ├── db/
│   │   ├── schema.sql
│   │   ├── migrations/
│   │   ├── migrate.js
│   │   ├── migrateEmail.js
│   │   └── seed.js
│   ├── .env.example
│   ├── requests.http
│   └── package.json
├── .gitignore
└── README.md
```

------------------------------------------------------------------------

## Persyaratan Sistem

-   Node.js versi 20 atau lebih baru.
-   npm versi 10 atau lebih baru.
-   PostgreSQL versi 15 atau lebih baru.
-   Git.

## Instalasi dan Konfigurasi

### 1. Clone Repository

``` bash
git clone <URL_REPOSITORY>
cd CareLog
```

Ganti `<URL_REPOSITORY>` dengan URL repository CareLog.

### 2. Instal Dependensi

``` bash
cd client
npm install
cd ../server
npm install
```

### 3. Konfigurasi Environment

Salin `client/.env.example` menjadi `client/.env`, lalu isi:

``` env
VITE_API_URL=http://localhost:5000/api
```

Salin `server/.env.example` menjadi `server/.env`, lalu sesuaikan
konfigurasi:

``` env
PORT=5000
CLIENT_ORIGIN=http://localhost:5173
DATABASE_URL=postgresql://postgres:password@localhost:5432/carelog
JWT_ACCESS_SECRET=ganti-dengan-secret-access-token
JWT_REFRESH_SECRET=ganti-dengan-secret-refresh-token
KADER_REGISTRATION_CODE=isi-kode-registrasi-posyandu
NODE_ENV=development
```

Sesuaikan kredensial database, secret JWT, dan kode registrasi dengan
lingkungan masing-masing. Jangan mengunggah file `.env` ke repository.
Jangan menaruh secret backend pada variabel berawalan `VITE_` karena
dapat terbaca oleh browser.

### 4. Persiapan Database

Pastikan PostgreSQL aktif. Jalankan perintah berikut dari folder
`server`:

``` bash
npm run db:migrate
npm run db:migrate:email
npm run db:seed
```

Perintah tersebut menyiapkan skema database, menjalankan migrasi kolom
email apabila diperlukan, dan memasukkan data awal untuk kebutuhan
pengujian atau demonstrasi. Jika database telah berisi data, periksa
kondisinya sebelum menjalankan seed.

### 5. Jalankan Backend

Pada terminal pertama:

``` bash
cd server
npm run dev
```

Backend berjalan pada `http://localhost:5000`. Status server dapat
diperiksa melalui `http://localhost:5000/api/health`.

### 6. Jalankan Frontend

Pada terminal kedua:

``` bash
cd client
npm run dev
```

Frontend berjalan pada `http://localhost:5173`. Buka alamat tersebut
melalui browser.

------------------------------------------------------------------------

## Registrasi dan Login Kader

Buat akun melalui halaman registrasi dengan mengisi email, kata sandi,
informasi Posyandu, dan kode registrasi yang telah dikonfigurasi melalui
`KADER_REGISTRATION_CODE` pada backend. Setelah registrasi berhasil,
pengguna dapat login menggunakan email dan kata sandi.

Kode registrasi hanya boleh diberikan kepada pihak yang berwenang.

------------------------------------------------------------------------

## Endpoint API

Seluruh endpoint menggunakan prefix `/api`. Endpoint privat dilindungi
middleware `verifyToken` dan menggunakan HTTP-only cookie.

  Method   Endpoint                       Fungsi
  -------- ------------------------------ ----------------------------------------------
  GET      `/api/health`                  Memeriksa status backend
  POST     `/api/auth/register`           Registrasi akun kader
  POST     `/api/auth/login`              Login kader
  POST     `/api/auth/me`                 Memeriksa sesi dan mengambil profil pengguna
  POST     `/api/auth/refresh`            Memperbarui access token
  POST     `/api/auth/logout`             Mengakhiri sesi
  GET      `/api/warga`                   Mengambil, mencari, dan memfilter warga
  GET      `/api/warga/:id`               Mengambil detail profil warga
  POST     `/api/warga`                   Menambahkan data warga
  GET      `/api/warga/:id/pemeriksaan`   Mengambil riwayat pemeriksaan
  POST     `/api/pemeriksaan`             Menambahkan pemeriksaan
  PUT      `/api/pemeriksaan/:id`         Memperbarui pemeriksaan
  GET      `/api/dashboard/ringkasan`     Mengambil ringkasan dashboard
  GET      `/api/logbook`                 Mengambil logbook bulanan
  GET      `/api/logbook/tahunan`         Mengambil rekap logbook tahunan

Parameter yang tersedia: - `/api/warga`: `q`, `kategori`, `page`,
`limit`. - `/api/dashboard/ringkasan`: `bulan`, `tahun`. -
`/api/logbook`: `bulan`, `tahun`, `kategori`. - `/api/logbook/tahunan`:
`tahun`, `kategori`.

Kategori warga: `bayi_balita`, `remaja`, `usia_produktif`, dan `lansia`.

------------------------------------------------------------------------

## Pengujian

Pengujian otomatis yang telah dijalankan:

  Pengujian                   Hasil
  ---------------- ----------------
  Backend            11/11 berhasil
  Frontend           71/71 berhasil
  Build frontend           Berhasil

Jalankan pengujian dengan perintah berikut dari root repository:

``` bash
npm --prefix server test
npm --prefix client test -- --run
npm --prefix client run lint
npm --prefix client run build
```

Pengujian API manual dilakukan menggunakan Postman melalui collection
**CareLog API Testing**, yang mencakup Authentication, Data Warga,
Pemeriksaan, Dashboard, dan Logbook. Skenario mencakup request berhasil,
validasi input, data duplikat, parameter tidak valid, serta akses tanpa
autentikasi.

------------------------------------------------------------------------

## Keamanan

-   Jangan mengunggah file `.env` ke repository.
-   Gunakan secret JWT yang kuat dan berbeda untuk access token dan
    refresh token.
-   Lindungi kode registrasi Posyandu.
-   Password disimpan dalam bentuk hash.
-   Endpoint privat memerlukan autentikasi.
-   Untuk lingkungan produksi, gunakan HTTPS dan konfigurasi cookie
    serta CORS sesuai domain aplikasi.

------------------------------------------------------------------------

## Kontributor

-   **Octavia** --- Pengembangan CareLog, meliputi perancangan UI/UX,
    frontend, backend, dan database.

------------------------------------------------------------------------

## Status Proyek

Implementasi fitur utama CareLog untuk Kader Posyandu, integrasi
frontend dan backend, pengujian otomatis, serta build frontend telah
diselesaikan.

Repository ini berisi source code aplikasi pada folder `client` dan
`server`, file `.gitignore`, serta README sebagai panduan instalasi dan
penggunaan.

Panduan ini menjelaskan cara menjalankan aplikasi pada lingkungan lokal.
Status deployment online mengikuti kondisi hosting yang digunakan.
