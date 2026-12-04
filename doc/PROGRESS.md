# Progress Kerja — CareLog

> Catatan: Sesuai arahan pemilik proyek, folder `doc/` berfungsi sebagai `docs/` sehingga file ini disimpan di `doc/PROGRESS.md`.

---

## 1. Fase dan Tugas yang Sedang Dikerjakan
- **Fase saat ini:** Fase 2 — Fondasi Frontend (`feat/fase-2-frontend-foundation`).
- **Tugas selesai baru saja:** Task 6 — Menulis dan menjalankan unit test Vitest + React Testing Library (`Button`, `Input`, `Chip`, `ProtectedRoute`).

---

## 2. Yang Sudah Selesai dan Sudah Diuji
- **Fase 0 — Setup & Perencanaan:** selesai & teruji.
- **Fase 1 — Database PostgreSQL & Backend Express:** selesai & teruji (`26/26` skenario API lulus di port `5000`).
- **Fase 2 — Task 1–5:** aset logo Figma, `client/.env`, Axios interceptor 401, Redux `authSlice`, 13 komponen UI dasar, `SidebarKader`, `RootLayout`, `ProtectedRoute`, `ErrorBoundary`, `NotFoundPage`, `router/index.jsx`, `LoginPage.jsx`, dan `KomponenPreviewPage.jsx` (`/_komponen`).
- **Fase 2 — Task 6:** seluruh 4 file test (10 skenario uji) untuk `Button`, `Input`, `Chip`, dan `ProtectedRoute` lulus (`vitest --run`), serta `vite build` sukses dalam `2.52s`.

---

## 3. Yang Belum Selesai
- **Fase 2 — Task 7:** Verifikasi alur auth & `/_komponen` lewat browser agent pada viewport 1280 px, perhitungan skor kontras warna, pembaruan `README.md`, `doc/ASSUMPTIONS.md`, `doc/BACKLOG.md`, dan commit akhir Fase 2.
- **Fase 3–6:** Fitur Warga, Pemeriksaan & Logbook, serta Uji Akhir & Opsional.

---

## 4. File yang Terakhir Diubah
- `client/src/vitest.setup.js`
- `client/vite.config.js`
- `client/src/components/ui/__tests__/{Button,Input,Chip}.test.jsx`
- `client/src/components/layout/__tests__/ProtectedRoute.test.jsx`
- `doc/PROGRESS.md`

---

## 5. Langkah Berikutnya
- Mengerjakan **Task 7**: menjalankan server backend & frontend dev server, menguji alur auth pada viewport 1280 px lewat browser agent, menghitung skor kontras warna, dan memperbarui dokumentasi.

---

## 6. Asumsi atau Masalah yang Terbuka
- `client/.gitignore` masih berstatus *modified* (unstaged) dari perubahan lokal sebelumnya dan sengaja tidak di-commit.
- Penyesuaian desain Figma vs `DESIGN-CareLog.md` & `AGENTS.md` akan dicatat di `doc/ASSUMPTIONS.md` pada Task 7.
