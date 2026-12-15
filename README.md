# CareLog — Web Pencatatan Pemeriksaan Posyandu RW 03 Kelurahan Made

## 1. Deskripsi Proyek

**CareLog** adalah aplikasi web pencatatan pemeriksaan kesehatan Posyandu yang dirancang khusus untuk **Kader Posyandu RW 03, Kelurahan Made, Surabaya**. Sistem ini menggunakan pendekatan **profile-centric**: identitas warga disimpan sekali sebagai profil, sehingga setiap bulan kader cukup mencari profil warga dan mencatat data pemeriksaan bulan berjalan pada **Monthly Logbook**.

Proyek ini dikembangkan oleh mahasiswa D4 Manajemen Informatika, Universitas Negeri Surabaya (UNESA), sebagai kolaborasi lintas divisi Studi Independen (Celerates): divisi Web UI/UX Development (aplikasi dan antarmuka) dan divisi Data Analyst & Business Intelligence (analisis data, ETL, dan dashboard).

---

## 2. Masalah yang Diselesaikan

Saat ini pencatatan Posyandu masih dilakukan di kertas atau formulir generik (Google Form), yang menimbulkan beberapa hambatan:
- **Identitas warga diketik ulang setiap bulan** (nama, NIK, tanggal lahir, alamat).
- **Riwayat pemeriksaan tidak terhubung** dalam satu alur profil warga.
- **Antarmuka kurang ramah** bagi kader dengan literasi digital yang beragam dan kondisi kerja yang cepat.

CareLog menyelesaikan masalah ini melalui alur pencarian profil, validasi kewajaran input sebelum simpan, serta rekap logbook bulanan yang terhubung langsung ke profil warga.

---

## 3. Fitur Utama (MVP Kader)

1. **Autentikasi Kader**: Registrasi mandiri akun kader dengan kode registrasi Posyandu (`KADER_REGISTRATION_CODE`) dan login berbasis **email + kata sandi** (`bcrypt`), rute privat (`ProtectedRoute`), pembatasan peran `kader`, serta sesi JWT HTTP-only cookie (`/api/auth/register`, `/api/auth/login`, `/api/auth/me`, `/api/auth/refresh`, `/api/auth/logout`).
2. **Beranda Kader (Dashboard Operasional)**: Ringkasan bulan berjalan (total warga terdaftar + rincian 4 kategori, sudah diperiksa + persentase + bar progres, belum diperiksa + tautan belum hadir), tombol **Daftarkan Warga Baru** & **Cari Warga**, serta tabel 5 **Aktivitas Pemeriksaan Terkini** dengan pencarian dan paginasi, terhubung langsung ke PostgreSQL.
3. **Cari Warga**: Pencarian global NIK atau nama dengan debounce 300 ms, filter 4 kategori + Semua, paginasi, kartu hasil yang bisa ditekan seluruhnya (`KartuWarga`), tombol **Daftarkan Warga Baru** / **Tambah Warga Baru** bila tidak ditemukan, serta mode `?mode=periksa`.
4. **Registrasi Warga Baru**: Stepper 3 langkah (`Identitas`, `Alamat`, `Ringkasan`), input identitas sekali dengan cek duplikasi NIK (`GET /api/warga?q=<nik>` + penanganan `409`), saran kategori otomatis berdasarkan umur (5–9 tahun manual), `nama_wali` khusus Bayi/Balita, dan dialog konfirmasi.
5. **Profil Warga**: Penyamaran NIK dengan tombol **Tampilkan NIK** / **Sembunyikan NIK**, umur otomatis, tombol aksi dinamis bulan ini, ringkasan pemeriksaan terakhir (`36px` + kalimat selisih), riwayat per bulan dengan modal detail (`ModalDetailPemeriksaan`), serta grafik tren Recharts 1 ukuran per grafik + kalimat kesimpulan + tabel alternatif.
6. **Form Monthly Logbook (Stepper)**: Form bertahap dinamis 3 langkah per kategori (Bayi/Balita, Remaja, Usia Produktif, Lansia) di `/warga/:id/periksa`, validasi batas kewajaran input (`BATAS_WAJAR`) dan peringatan perubahan besar (`AMBANG_PERUBAHAN`), penurunan periode bulan/tahun dari tanggal periksa WIB, dialog konfirmasi, serta penanganan `409`.
7. **Logbook Bulanan**: Filter bulan, tahun, dan 4 kategori MVP + Semua di `/logbook`; 4 kartu KPI capaian; grafik batang capaian 1 tahun kalender; tab **Sudah Diperiksa**; serta tab **Daftar Belum Hadir** (mendukung `?tab=belum-hadir`) dengan aksi cepat ke form pemeriksaan.

> Rincian backlog lengkap tersedia di [doc/BACKLOG.md](./doc/BACKLOG.md).

---

## 4. Teknologi yang Digunakan

| Lapisan | Teknologi |
|---|---|
| Frontend | React, Vite, React Router (`createBrowserRouter`), Redux Toolkit (`createAsyncThunk`), Axios, Tailwind CSS v3, `lucide-react`, `@fontsource/poppins` |
| Grafik | Recharts `[DI LUAR MATERI: library grafik paling ringan untuk React]` |
| Pengujian Frontend | Vitest `[DI LUAR MATERI: menggantikan Jest karena proyek memakai Vite]`, React Testing Library, `jsdom` |
| Backend | Node.js, Express.js, `pg` (node-postgres), `bcrypt`, `jsonwebtoken`, `cookie-parser`, `cors`, `dotenv`, `nodemon` |
| Database | PostgreSQL (SQL murni tanpa ORM) |

---

## 5. Prasyarat Instalasi

- **Node.js** v20+ (diuji pada v26.13.1) dan **npm** v10+ (diuji pada 11.20.0)
- **PostgreSQL** 15+ (diuji pada PostgreSQL 18)
- **Git**

---

## 6. Langkah Instalasi, Setup Database, dan Menjalankan Aplikasi

1. **Clone repository** dan pindah ke direktori proyek:
   ```bash
   git clone <url-repository>
   cd care_log
   ```
2. **Pasang dependensi frontend dan backend:**
   ```bash
   cd client && npm install
   cd ../server && npm install
   ```
3. **Siapkan environment variable:**
   - Salin `client/.env.example` menjadi `client/.env`
   - Salin `server/.env.example` menjadi `server/.env` dan sesuaikan kredensial PostgreSQL serta secret JWT Anda
4. **Migrasi skema, migrasi email, dan akun kader:**
   Pastikan layanan PostgreSQL aktif. Skrip migrasi akan membuat database `carelog` secara otomatis jika belum ada, lalu menjalankan `server/db/schema.sql`. Untuk database yang dibuat sebelum penambahan kolom email, tersedia migrasi non-destruktif `db:migrate:email` (`server/db/migrations/001_add_email_to_users.sql`):
   ```bash
   cd server
   npm run db:migrate
   npm run db:migrate:email
   npm run db:seed
   ```
   **Autentikasi Kader Asli:**
   - Kader mendaftarkan akun melalui `/register` (atau `POST /api/auth/register`) menggunakan **email**, kata sandi (minimal 8 karakter), nama wilayah Posyandu, dan **kode registrasi Posyandu** (`KADER_REGISTRATION_CODE` pada `server/.env`), lalu masuk lewat `/login` menggunakan email dan kata sandi tersebut.
   - Catatan: akun demo lama `kader.rw03` dari `db:seed` tidak memiliki kolom `email` terisi secara otomatis; gunakan halaman `/register` untuk membuat akun kader aktif berbasis email.
   - Data seed mencakup **30 warga fiktif** (NIK rekaan berawalan `3578`), riwayat pemeriksaan 6 bulan terakhir, beberapa warga yang sengaja belum diperiksa bulan berjalan (untuk demo daftar belum hadir), serta kasus demo peringatan perubahan berat badan (`Dwi Prasetyo`, NIK `3578031204880015`).
5. **Jalankan server dan client di terminal terpisah:**
   - Terminal 1 (Backend — port `5000`):
     ```bash
     cd server
     npm run dev
     ```
   - Terminal 2 (Frontend — port `5173`):
     ```bash
     cd client
     npm run dev
     ```
6. Buka `http://localhost:5000/api/health` untuk memeriksa backend dan `http://localhost:5173` untuk frontend. Pengujian API manual dapat dijalankan lewat [server/requests.http](./server/requests.http).
7. **Menjalankan pengujian otomatis & lint:**
   ```bash
   # Uji backend (Node test runner)
   npm --prefix server test

   # Uji frontend (Vitest + React Testing Library), lint, dan build
   npm --prefix client test -- --run
   npm --prefix client run lint
   npm --prefix client run build
   ```

---

## 7. Struktur Folder

```text
care_log/
├── doc/                      (PRD, DESIGN-CareLog, figma/, research/, BACKLOG.md, ASSUMPTIONS.md, PROGRESS.md)
├── server/
│   ├── src/
│   │   ├── config/           (env.js)
│   │   ├── db/               (pool.js)
│   │   ├── middleware/       (verifyToken.js, errorHandler.js)
│   │   ├── utils/            (validasi.js, umur.js)
│   │   ├── controllers/      (auth, warga, pemeriksaan, dashboard, logbook)
│   │   ├── routes/           (auth, warga, pemeriksaan, dashboard, logbook)
│   │   └── index.js
│   ├── db/                   (schema.sql, migrate.js, migrateEmail.js, migrations/, seed.js)
│   ├── requests.http
│   ├── .env.example
│   └── package.json
├── client/
│   ├── src/
│   │   ├── app/
│   │   ├── services/
│   │   ├── features/{auth,warga,pemeriksaan,dashboard,logbook}/
│   │   ├── components/{ui,layout,warga,pemeriksaan}/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── router/
│   │   ├── hooks/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── package.json
├── .gitignore
└── README.md
```

---

## 8. Konfigurasi Environment Variable

Jangan pernah meng-commit file `.env` ke Git. Gunakan `.env.example` sebagai acuan:

**`client/.env.example`**
```env
VITE_API_URL=http://localhost:5000/api
```
> Jangan menaruh secret backend di variabel berawalan `VITE_` karena nilainya terbaca oleh browser.

**`server/.env.example`**
```env
PORT=5000
CLIENT_ORIGIN=http://localhost:5173
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/carelog
JWT_ACCESS_SECRET=ganti-dengan-secret-access-token
JWT_REFRESH_SECRET=ganti-dengan-secret-refresh-token
KADER_REGISTRATION_CODE=isi-kode-registrasi-posyandu
NODE_ENV=development
```
> Backend juga mendukung variabel terpisah `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, dan `JWT_SECRET`. Pada `NODE_ENV=production`, `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`, dan `KADER_REGISTRATION_CODE` wajib dikonfigurasi.

---

## 9. Endpoint API (Prefix `/api`)

Seluruh endpoint privat dilindungi middleware `verifyToken` melalui HTTP-only cookie (`accessToken`).

| Method | Endpoint | Auth | Fungsi |
|---|---|---|---|
| `GET` | `/api/health` | Publik | Cek status server |
| `POST` | `/api/auth/register` | Publik (`KADER_REGISTRATION_CODE`) | Registrasi mandiri akun kader (`role` ditetapkan backend `kader`), set HTTP-only cookie |
| `POST` | `/api/auth/login` | Publik | Verifikasi email + kata sandi kader (`bcrypt`), set cookie HTTP-only (`accessToken` + `refreshToken`) |
| `POST` | `/api/auth/me` | `verifyToken` | Ambil profil kader aktif dari cookie |
| `POST` | `/api/auth/refresh` | Cookie `refreshToken` | Terbitkan ulang cookie `accessToken` |
| `POST` | `/api/auth/logout` | Cookie | Hapus cookie sesi |
| `GET` | `/api/warga?q=&kategori=&page=&limit=` | `verifyToken` | Cari warga berdasarkan prefix NIK atau nama (`ILIKE`), terpaginasi |
| `GET` | `/api/warga/:id` | `verifyToken` | Profil warga, umur otomatis, pemeriksaan terakhir, & status bulan ini |
| `POST` | `/api/warga` | `verifyToken` | Registrasi warga baru (`409` bila NIK sudah ada) |
| `GET` | `/api/warga/:id/pemeriksaan` | `verifyToken` | Riwayat pemeriksaan warga urut terbaru dulu |
| `POST` | `/api/pemeriksaan` | `verifyToken` | Simpan pemeriksaan bulanan (`409` bila bulan sama sudah ada, `422` bila di luar rentang/kolom kategori lain) |
| `PUT` | `/api/pemeriksaan/:id` | `verifyToken` | Perbarui data pemeriksaan |
| `GET` | `/api/dashboard/ringkasan?bulan=&tahun=` | `verifyToken` | Total warga terdaftar, sudah/belum diperiksa, & rincian per 4 kategori |
| `GET` | `/api/logbook?bulan=&tahun=&kategori=` | `verifyToken` | Daftar warga sudah diperiksa + daftar warga belum hadir |
| `GET` | `/api/logbook/tahunan?tahun=&kategori=` | `verifyToken` | Rekap jumlah pemeriksaan per bulan dalam 1 tahun kalender |

---

## 10. Cara Penggunaan dan Contoh Request/Response

### Login Kader
Request:
```http
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "siti.aminah@posyandu.id",
  "password": "SandiKuat2026!"
}
```

Response (`200 OK`, disertai `Set-Cookie` HTTP-only `accessToken` dan `refreshToken`):
```json
{
  "message": "Berhasil masuk.",
  "user": {
    "id": 2,
    "username": "siti.aminah_ab12cd",
    "email": "siti.aminah@posyandu.id",
    "nama": "Siti Aminah",
    "role": "kader",
    "posyandu": "Posyandu RW 03 Kel. Made"
  }
}
```

### Simpan Pemeriksaan Baru
Request:
```http
POST http://localhost:5000/api/pemeriksaan
Content-Type: application/json

{
  "warga_id": 7,
  "periode_bulan": 12,
  "periode_tahun": 2026,
  "tanggal_periksa": "2026-12-04",
  "bb": 12.6,
  "tb": 92.5,
  "lingkar_kepala": 48.2,
  "lila": 16.4,
  "imunisasi_diberikan": true,
  "jenis_imunisasi": "DPT Lanjutan"
}
```

Response (`201 Created`):
```json
{
  "message": "Data pemeriksaan berhasil disimpan.",
  "data": {
    "id": 172,
    "warga_id": 7,
    "periode_bulan": 12,
    "periode_tahun": 2026,
    "tanggal_periksa": "2026-12-04",
    "bb": 12.6,
    "tb": 92.5,
    "lingkar_kepala": 48.2,
    "lila": 16.4,
    "lingkar_pinggang": null,
    "sistolik": null,
    "diastolik": null,
    "imunisasi_diberikan": true,
    "jenis_imunisasi": "DPT Lanjutan",
    "catatan": null,
    "kader_id": 1
  },
  "warnings": []
}
```

### Contoh Error Validasi (`422 Unprocessable Entity`)
```json
{
  "message": "Data pemeriksaan belum valid. Periksa kembali isian Anda.",
  "errors": {
    "bb": "Berat Badan harus berada pada rentang wajar 2–25 kg."
  }
}
```

---

## 11. Kontributor

- **Octavia** — Peserta Studi Independen Web UI/UX Development (Celerates). Peran: perancangan UI/UX, frontend, backend, dan database aplikasi.
- **Najwa Afina** — Peserta Studi Independen Data Analyst & Business Intelligence (Celerates). Peran: analisis data, ETL, dan dashboard untuk konteks pemantauan Posyandu *(dalam pengerjaan)*.
