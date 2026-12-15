# Progress Kerja — CareLog

> Catatan: Sesuai arahan pemilik proyek, folder `doc/` berfungsi sebagai `docs/` sehingga file ini disimpan di `doc/PROGRESS.md`.

---

## 1. Fase dan Tugas yang Sedang Dikerjakan
- **Branch aktif:** `feat/lanjutan-carelog` (berbasis `main` `70b7730` hasil merge PR #3 dan PR #4).
- **Tahap baru selesai:** Integrasi Autentikasi Kader Berbasis Email + Penghapusan Silent Demo Fallback + Perbaikan Bug Kritis (Tahap 1–3).
- **Fase berikutnya:** Fase 6 — QA end-to-end di browser bersama PostgreSQL aktif, code splitting bundle Vite, dan evaluasi penghapusan rute uji `/_komponen`.

---

## 2. Yang Sudah Selesai dan Sudah Diuji
- **Fase 0–3:** Setup, Backend Express + PostgreSQL, Fondasi Frontend + HeaderNav + Dashboard, Pencarian, Registrasi Warga, dan Profil Warga.
- **Fase 4 & Fase 5 (PR #3 & PR #4 dari `main`):** `LogbookPage.jsx`, `logbookSlice.js`, `PeriksaWargaPage.jsx`, `pemeriksaanSlice.js`, dan `validasi.js` tetap dipertahankan sebagai acuan utama.
- **Tahap 1 (Integrasi Backend Auth Email & Keamanan):**
  - Sinkronisasi file migrasi non-destruktif (`001_add_email_to_users.sql`, `migrateEmail.js`, `schema.sql`, `package.json`, `.env.example`) tanpa menjalankan ulang migrasi/seed ke DB lokal.
  - Integrasi registrasi mandiri Kader (`KADER_REGISTRATION_CODE` via `timingSafeEqual`, role dipaksa `'kader'`), login email + `bcrypt`, validasi `env.js` production, `verifyToken.js`, `errorHandler.js` (`409` email), `validasiRegistrasiKader`/`validasiLoginKader`, dan `server/tests/auth.test.js`.
- **Tahap 2 (Integrasi Frontend Auth, ProtectedRoute, & Reset State):**
  - Integrasi `RegisterPage.jsx`, `LoginPage.jsx` berbasis email + tautan `/register`, `AkunPage.jsx` menampilkan email, `/auth/register` di `AUTH_REFRESH_EXCLUDED`, `<ProtectedRoute>` & rute `/register` di `router/index.jsx`, `RootLayout.jsx` dengan `getCurrentUser()`, `logoutUser()`, dan dialog `"Panduan Singkat Kader CareLog"`.
  - Penambahan reset Redux state saat logout di `dashboardSlice`, `wargaSlice`, `pemeriksaanSlice`, dan `logbookSlice` (`logoutReset.test.js` & `AuthFlow.test.jsx`).
- **Tahap 3 (Penghapusan Silent Demo Fallback & Perbaikan Bug Kritis):**
  - Penghapusan silent demo fallback (`DEMO_DASHBOARD`, `buatDemoLogbook`, `DEMO_WARGA_PERIKSA`, `isDemoFallback`, `isDemoSaved`) agar semua fitur terhubung ke PostgreSQL asli dan menampilkan `PesanError` jujur saat API gagal.
  - Perbaikan normalisasi koma desimal Indonesia (`"8,4"`) pada `FieldAngka.jsx`, pembersihan 2 warning `oxlint` (`BerandaPage.jsx` & `dashboardSlice.js`), format angka Indonesia di `BerandaPage.jsx`, sinkronisasi `?tab=belum-hadir` di `LogbookPage.jsx`, tombol bantu `409` di `PeriksaWargaPage.jsx`, validasi tanggal WIB bulan berjalan & penurunan periode di `validasi.js`, serta `kader_nama` pada respons `POST /api/pemeriksaan`.

---

## 3. Yang Belum Selesai
- **Fase 6 (QA & Finalisasi):**
  - Uji end-to-end manual di browser (`http://localhost:5173`, lebar `1280 px`) melawan server Express & PostgreSQL lokal yang aktif (daftar akun kader via `/register`, login email, Dashboard, Cari/Registrasi/Profil Warga, Pemeriksaan Bulanan, Logbook, Akun, dan Keluar).
  - Code splitting (`React.lazy` per rute) untuk menurunkan ukuran bundle JS utama Vite yang masih > 500 kB.
  - Evaluasi penghapusan rute `/_komponen` sebelum finalisasi presentasi.

---

## 4. File yang Terakhir Diubah
- Backend: `server/.env.example`, `server/package.json`, `server/requests.http`, `server/db/schema.sql`, `server/db/migrateEmail.js`, `server/db/migrations/001_add_email_to_users.sql`, `server/src/config/env.js`, `server/src/utils/validasi.js`, `server/src/controllers/authController.js`, `server/src/controllers/pemeriksaanController.js`, `server/src/routes/authRoutes.js`, `server/src/middleware/verifyToken.js`, `server/src/middleware/errorHandler.js`, `server/tests/auth.test.js`, `server/tests/pemeriksaanValidasi.test.js`.
- Frontend: `client/src/services/api.js`, `client/src/features/auth/authSlice.js`, `client/src/features/dashboard/dashboardSlice.js`, `client/src/features/warga/wargaSlice.js`, `client/src/features/pemeriksaan/pemeriksaanSlice.js`, `client/src/features/logbook/logbookSlice.js`, `client/src/components/layout/ProtectedRoute.jsx`, `client/src/components/ui/FieldAngka.jsx`, `client/src/layouts/RootLayout.jsx`, `client/src/router/index.jsx`, `client/src/pages/LoginPage.jsx`, `client/src/pages/RegisterPage.jsx`, `client/src/pages/AkunPage.jsx`, `client/src/pages/BerandaPage.jsx`, `client/src/pages/PeriksaWargaPage.jsx`, `client/src/pages/LogbookPage.jsx`, `client/src/utils/validasi.js`, serta seluruh file test terkait.
- Dokumentasi: `README.md`, `doc/ASSUMPTIONS.md`, `doc/BACKLOG.md`, `doc/PROGRESS.md`.

---

## 5. Langkah Berikutnya
- Pemilik proyek menguji alur penuh secara manual di browser dengan `server` + PostgreSQL aktif (pastikan `KADER_REGISTRATION_CODE` terisi di `server/.env` dan daftar akun baru lewat `/register` jika akun demo lama belum memiliki email), lalu lanjutkan ke Fase 6 (code splitting & QA final).
