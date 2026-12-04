# Progress Kerja — CareLog

> Catatan: Sesuai arahan pemilik proyek, folder `doc/` berfungsi sebagai `docs/` sehingga file ini disimpan di `doc/PROGRESS.md`.

---

## 1. Fase dan Tugas yang Sedang Dikerjakan
- **Fase saat ini:** Fase 1 — Database PostgreSQL dan Backend Express (**Selesai**; menunggu arahan untuk memulai Fase 2).
- **Branch aktif:** `feat/fase-1-backend`

---

## 2. Yang Sudah Selesai dan Sudah Diuji
- **Fase 0 — Setup & Perencanaan:**
  - Inisialisasi Git, `.gitignore`, branch `main`, `develop`, `feat/fase-0-setup`.
  - Struktur folder monorepo `client/` dan `server/`.
  - Scaffold React + Vite + dependensi (`@reduxjs/toolkit`, `react-redux`, `react-router-dom`, `axios`, `tailwindcss@^3`, `recharts`, `lucide-react`, `@fontsource/poppins`, `vitest`, `@testing-library/react`, `jsdom`) dan Express + dependensi backend (`pg`, `bcrypt`, `jsonwebtoken`, `cookie-parser`, `cors`, `dotenv`, `nodemon`).
  - Design tokens `doc/DESIGN-CareLog (1).md` §13 disalin ke `client/tailwind.config.js` dan `client/src/index.css`.
  - `doc/BACKLOG.md`, `doc/ASSUMPTIONS.md`, dan `README.md` awal dibuat.
  - Teruji: `npm --prefix client run build`, `client` dev server (`http://localhost:5173`), dan `server` dev server (`http://localhost:5000/api/health`).
- **Fase 1 — Database PostgreSQL & Backend Express:**
  - Skema PostgreSQL murni (`server/db/schema.sql`) dengan tabel `users`, `warga`, `pemeriksaan`, seluruh PK/FK/UNIQUE/CHECK, index, dan komentar penjelasan constraint.
  - Migrasi (`server/db/migrate.js`) dan seed (`server/db/seed.js`) menghasilkan database `carelog`, 1 akun kader demo (`kader.rw03`), 30 warga fiktif (4 kategori, NIK `3578...`), 171 catatan pemeriksaan 6 bulan terakhir (9 warga disisakan belum hadir bulan berjalan, 1 kasus perubahan BB besar pada `Dwi Prasetyo`).
  - Middleware `verifyToken` & `errorHandler`, utilitas `validasi.js` (per kategori & peringatan perubahan) dan `umur.js`.
  - 13 endpoint API (`/api/auth/*`, `/api/warga*`, `/api/pemeriksaan*`, `/api/dashboard/ringkasan`, `/api/logbook*`).
  - Teruji langsung terhadap server berjalan di `http://localhost:5000` dengan **26 kasus uji lulus (0 gagal)**: `GET /api/health` (200), login salah (401), login kosong (422), akses tanpa cookie pada `/auth/me`, `/warga`, `/dashboard/ringkasan` (401), login benar + `/auth/me` + `/auth/refresh` (200), pencarian & detail warga (200), NIK duplikat (409), registrasi warga baru (201), riwayat pemeriksaan (200), nilai di luar rentang (422), kolom lintas kategori (422), sistolik <= diastolik (422), pemeriksaan ganda bulan sama (409), simpan pemeriksaan valid + warning perubahan besar & update `PUT` (201/200), dashboard & logbook bulanan/tahunan (200), dan logout + verifikasi sesi terhapus (200 → 401). Database kemudian di-seed ulang ke kondisi awal (30 warga fiktif).

---

## 3. Yang Belum Selesai
- **Fase 2 — Fondasi Frontend & Autentikasi:**
  - Router (`createBrowserRouter`), `RootLayout` (sidebar tetap 260 px + `Outlet`), `ProtectedRoute`, `ErrorBoundary`.
  - Axios instance (`withCredentials: true`) + interceptor 401 (`_retry` + single `refreshing` promise).
  - Redux store & `authSlice` (`createAsyncThunk` + `.unwrap()`).
  - Komponen UI atom/molekul dasar (`Button`, `Input`, `Chip`, dll.) dan halaman Login kader.
- **Fase 3–6 (disesuaikan rencana berikutnya):**
  - Halaman Beranda kader, Cari Warga, Registrasi Warga Baru, Profil Warga, Stepper Pemeriksaan Dinamis + `validasi.js` frontend, Logbook Bulanan + grafik Recharts, serta pengujian Vitest/RTL + E2E browser.

---

## 4. File yang Terakhir Diubah
- `doc/PROGRESS.md` (baru dibuat)
- Commit sebelumnya pada Fase 1: `README.md`, `doc/BACKLOG.md`, `doc/ASSUMPTIONS.md`, `server/requests.http`, `server/src/index.js`, `server/src/db/pool.js`, `server/src/config/env.js`, `server/src/middleware/*`, `server/src/utils/*`, `server/src/controllers/*`, `server/src/routes/*`, `server/db/schema.sql`, `server/db/migrate.js`, `server/db/seed.js`.

---

## 5. Langkah Berikutnya
1. Menunggu persetujuan untuk memulai perencanaan (Implementation Plan & Task List) **Fase 2** (Fondasi Frontend, Routing, Axios Interceptor, Redux Auth, Layout Sidebar, dan Halaman Login).
2. Memastikan aturan pembaruan `doc/PROGRESS.md` + commit dijalankan setiap selesai satu tugas pada fase berikutnya.

---

## 6. Asumsi atau Masalah yang Terbuka
- `client/.gitignore` memiliki modifikasi lokal yang belum di-stage (berasal dari luar alur Fase 1, sengaja dibiarkan tidak tersentuh selama Fase 1).
- Seluruh asumsi domain (batas kategori umur, ambang kewajaran `validasi.js`, dan status bukti riset `K01–K05`/`D01–D05`) tercatat di `doc/ASSUMPTIONS.md` dan masih menunggu konfirmasi Puskesmas/lapangan.
- Di `doc/BACKLOG.md`, pembagian fase perlu diselaraskan bahwa Fase 1 kini mencakup Database + Backend Express (sehingga fase Frontend dimulai pada Fase 2).
