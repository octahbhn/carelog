# Progress Kerja — CareLog

> Catatan: Sesuai arahan pemilik proyek, folder `doc/` berfungsi sebagai `docs/` sehingga file ini disimpan di `doc/PROGRESS.md`.

---

## 1. Fase dan Tugas yang Sedang Dikerjakan
- **Fase saat ini:** Fase 2 — Fondasi Frontend (`feat/fase-2-frontend-foundation`).
- **Tugas selesai baru saja:** Task 5 — Halaman `LoginPage.jsx` (semirip Figma `Login Kader Posyandu — CareLog.png` + `DESIGN.md` §6.13) dan halaman preview komponen `/_komponen` (`KomponenPreviewPage.jsx`).

---

## 2. Yang Sudah Selesai dan Sudah Diuji
- **Fase 0 — Setup & Perencanaan:** selesai & teruji.
- **Fase 1 — Database PostgreSQL & Backend Express:** selesai & teruji (`26/26` skenario API lulus di port `5000`).
- **Fase 2 — Task 1–4:** aset logo Figma, `client/.env`, `services/api.js`, `app/store.js`, `authSlice.js`, 13 komponen UI dasar, `SidebarKader`, `RootLayout`, `ProtectedRoute`, `ErrorBoundary`, `NotFoundPage`, dan `router/index.jsx` (build berhasil `2.14s`).
- **Fase 2 — Task 5:** `LoginPage.jsx` (header biru, logo besar, kartu putih, tombol `"Tampilkan"` kata sandi, pesan bantuan koordinator, terhubung ke `loginUser`) dan `KomponenPreviewPage.jsx` (`/_komponen`).

---

## 3. Yang Belum Selesai
- **Fase 2 — Fondasi Frontend:**
  - Task 6: Unit test Vitest + React Testing Library (`Button`, `Input`, `Chip`, `ProtectedRoute`).
  - Task 7: Verifikasi browser 1280 px, skor kontras warna, pembaruan `README.md`, `doc/ASSUMPTIONS.md`, `doc/BACKLOG.md`.
- **Fase 3–6:** Fitur Warga, Pemeriksaan & Logbook, serta Uji Akhir & Opsional.

---

## 4. File yang Terakhir Diubah
- `client/src/pages/LoginPage.jsx`
- `client/src/pages/KomponenPreviewPage.jsx`
- `doc/PROGRESS.md`

---

## 5. Langkah Berikutnya
- Mengerjakan **Task 6**: menulis dan menjalankan unit test Vitest + React Testing Library untuk `Button`, `Input`, `Chip`, dan `ProtectedRoute`, lalu commit.

---

## 6. Asumsi atau Masalah yang Terbuka
- `client/.gitignore` masih berstatus *modified* (unstaged) dari perubahan lokal sebelumnya dan sengaja tidak di-commit.
- Penyesuaian desain Figma vs `DESIGN-CareLog.md` & `AGENTS.md` akan dicatat di `doc/ASSUMPTIONS.md` pada Task 7.
