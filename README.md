# CareLog — Web Pencatatan Pemeriksaan Posyandu RW 03 Kelurahan Made

## 1. Deskripsi Proyek

**CareLog** adalah aplikasi web pencatatan pemeriksaan kesehatan Posyandu yang dirancang khusus untuk **Kader Posyandu RW 03, Kelurahan Made, Surabaya**. Sistem ini menggunakan pendekatan **profile-centric**: identitas warga disimpan sekali sebagai profil, sehingga setiap bulan kader cukup mencari profil warga dan mencatat data pemeriksaan bulan berjalan pada **Monthly Logbook**.

Proyek ini dikembangkan sebagai proyek mini individu Studi Independen (Web UI/UX Development — Celerates) oleh mahasiswa D4 Manajemen Informatika, Universitas Negeri Surabaya (UNESA).

---

## 2. Masalah yang Diselesaikan

Saat ini pencatatan Posyandu masih dilakukan di kertas atau formulir generik (Google Form), yang menimbulkan beberapa hambatan:
- **Identitas warga diketik ulang setiap bulan** (nama, NIK, tanggal lahir, alamat).
- **Riwayat pemeriksaan tidak terhubung** dalam satu alur profil warga.
- **Antarmuka kurang ramah** bagi kader dengan literasi digital yang beragam dan kondisi kerja yang cepat.

CareLog menyelesaikan masalah ini melalui alur pencarian profil, validasi kewajaran input sebelum simpan, serta rekap logbook bulanan yang terhubung langsung ke profil warga.

---

## 3. Fitur Utama (MVP Kader)

1. **Autentikasi Kader**: Login dan logout kader dengan rute privat berbasis JWT HTTP-only cookie *(akan dilengkapi pada Fase 2–3)*.
2. **Beranda Kader**: Ringkasan bulan berjalan (terdaftar, sudah diperiksa, belum diperiksa, rincian 4 kategori) dan tombol utama **Cari Warga** *(akan dilengkapi pada Fase 4)*.
3. **Cari Warga**: Pencarian global NIK atau nama, filter kategori, hasil berupa kartu, dan tombol **Tambah Warga Baru** bila belum terdaftar *(akan dilengkapi pada Fase 4)*.
4. **Registrasi Warga Baru**: Input identitas sekali dengan cek duplikasi NIK dan saran kategori otomatis berdasarkan umur *(akan dilengkapi pada Fase 4)*.
5. **Profil Warga**: Penyamaran NIK dengan tombol **Tampilkan**, umur otomatis, ringkasan terakhir, riwayat pemeriksaan, dan grafik tren sederhana *(akan dilengkapi pada Fase 4–5)*.
6. **Form Monthly Logbook (Stepper)**: Form bertahap dinamis per kategori (Bayi/Balita, Remaja, Usia Produktif, Lansia) dengan validasi batas kewajaran input, peringatan perubahan besar dari bulan lalu, dan dialog konfirmasi *(akan dilengkapi pada Fase 5)*.
7. **Logbook Bulanan**: Filter bulan, tahun, dan kategori; tabel warga sudah diperiksa; daftar warga belum hadir; serta grafik capaian 1 tahun kalender *(akan dilengkapi pada Fase 5)*.

> Rincian backlog lengkap dan pembagian sprint tersedia di [doc/BACKLOG.md](./doc/BACKLOG.md).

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
- **PostgreSQL** 15+ *(dibutuhkan mulai Fase 1)*
- **Git**

---

## 6. Langkah Instalasi dan Menjalankan Aplikasi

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
   - Salin `server/.env.example` menjadi `server/.env` dan sesuaikan nilainya
4. **Siapkan database PostgreSQL:** *(akan dilengkapi pada Fase 1 melalui `server/db/schema.sql` dan `server/db/seed.sql`)*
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
6. Buka browser ke `http://localhost:5173` (frontend) dan `http://localhost:5000/api/health` (backend).

---

## 7. Struktur Folder

```text
care_log/
├── doc/                      (PRD, DESIGN-CareLog, figma/, research/, BACKLOG.md, ASSUMPTIONS.md)
├── server/
│   ├── src/{config,db,middleware,routes,controllers}/
│   ├── db/                   (schema.sql, seed.sql — akan dilengkapi di Fase 1)
│   ├── .env.example
│   └── package.json
├── client/
│   ├── src/
│   │   ├── app/
│   │   ├── services/
│   │   ├── features/{auth,warga,pemeriksaan,dashboard}/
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
NODE_ENV=development
```

---

## 9. Endpoint API

Status saat ini (Fase 0):
- `GET /` — Health check dasar (`{ "message": "hello" }`)
- `GET /api/health` — Status server (`{ "status": "ok", "message": "hello" }`)

Endpoint autentikasi, warga, pemeriksaan, dan logbook **akan dilengkapi** pada Fase 2.

---

## 10. Cara Penggunaan dan Contoh Request/Response

**Contoh Health Check (Fase 0):**

Request:
```http
GET http://localhost:5000/api/health
```

Response (`200 OK`):
```json
{
  "status": "ok",
  "message": "hello"
}
```

Contoh request/response alur login, pencarian warga, registrasi, dan pencatatan pemeriksaan **akan dilengkapi** pada Fase 2–5.

---

## 11. Kontributor

- **Octavia** — Mahasiswa D4 Manajemen Informatika (UNESA) / Peserta Studi Independen Web UI/UX Development (Celerates) *(detail profil akan dilengkapi)*.
