# Progress Kerja — CareLog

> Catatan: Sesuai arahan pemilik proyek, folder `doc/` berfungsi sebagai `docs/` sehingga file ini disimpan di `doc/PROGRESS.md`.

---

## 1. Fase dan Tugas yang Sedang Dikerjakan
- **Branch aktif:** `feat/lanjutan-carelog` (berbasis `main` `70b7730` hasil merge PR #3 dan PR #4).
- **Fase selesai baru saja:** **Fase 6 — Code Splitting, Pembersihan Rute Sementara, Optimasi Bundle & QA Regresi** (**SELESAI**).

---

## 2. Yang Sudah Selesai dan Sudah Diuji
- **Fase 0–5 & Integrasi Auth Email:**
  - Setup, Backend Express + PostgreSQL, Auth Kader Email + `KADER_REGISTRATION_CODE`, Fondasi Frontend + `HeaderNav` + `ProtectedRoute`, Beranda, Pencarian/Registrasi/Profil Warga, Form Pemeriksaan Bulanan (tanpa demo fallback), dan Logbook Bulanan & Tahunan (tanpa demo fallback).
- **Fase 6 (Optimasi Bundle & QA Regresi):**
  - Menerapkan *code splitting* tingkat rute dengan `React.lazy` dan `<Suspense>` pada seluruh halaman di `client/src/router/index.jsx` memakai `PageLoadingFallback.jsx` sesuai Design CareLog (`bg-cream`, kartu putih, `Spinner` dengan teks `"Sedang memuat halaman…"`).
  - Menghapus rute sementara `/_komponen` beserta `KomponenPreviewPage.jsx` yang sudah tidak diperlukan.
  - Menurunkan ukuran bundle entry utama Vite dari `966,76 kB` menjadi `450,61 kB` (dan chunk terpisah per halaman, termasuk `ProfilWargaPage` `411,66 kB`) tanpa peringatan ukuran chunk (`> 500 kB`).
  - Menambahkan uji regresi router & Suspense (`client/src/router/__tests__/router.test.jsx`) serta menjalankan kembali seluruh suite test backend (`npm --prefix server test`), test frontend (`vitest`), `oxlint`, dan `vite build`.

---

## 3. Yang Belum Selesai
- Verifikasi akhir end-to-end manual oleh pemilik proyek di browser (`1280 px`) bersama PostgreSQL lokal sebelum merge/push.

---

## 4. File yang Terakhir Diubah
- `client/src/components/layout/PageLoadingFallback.jsx` *(baru)*
- `client/src/router/lazyPages.jsx` *(baru)*
- `client/src/router/index.jsx` *(diubah: `React.lazy`, `Suspense`, hapus `/_komponen`, ekspor `routes`)*
- `client/src/router/__tests__/router.test.jsx` *(baru)*
- `client/src/pages/KomponenPreviewPage.jsx` *(dihapus)*
- `doc/BACKLOG.md`, `doc/PROGRESS.md` *(diperbarui)*

---

## 5. Langkah Berikutnya
- Jika hasil pengujian manual akhir di browser sudah sesuai, lakukan commit dan tunggu instruksi push/merge ke repository GitHub.
