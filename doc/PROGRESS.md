# Progress Kerja — CareLog

> Catatan: Sesuai arahan pemilik proyek, folder `doc/` berfungsi sebagai `docs/` sehingga file ini disimpan di `doc/PROGRESS.md`.

---

## 1. Fase dan Tugas yang Sedang Dikerjakan
- **Fase saat ini:** Fase 2 — Fondasi Frontend (`feat/fase-2-frontend-foundation`).
- **Tugas selesai baru saja:** Task 4 — `SidebarKader`, `RootLayout`, `ProtectedRoute`, `ErrorBoundary`, `NotFoundPage`, halaman placeholder, `router/index.jsx`, dan integrasi `Provider` + `RouterProvider` di `main.jsx`.

---

## 2. Yang Sudah Selesai dan Sudah Diuji
- **Fase 0 — Setup & Perencanaan:** selesai & teruji.
- **Fase 1 — Database PostgreSQL & Backend Express:** selesai & teruji (`26/26` skenario API lulus di port `5000`).
- **Fase 2 — Task 1–3:** aset logo Figma, `client/.env`, `services/api.js`, `app/store.js`, `features/auth/authSlice.js`, dan 13 komponen UI dasar.
- **Fase 2 — Task 4:** `SidebarKader` (260 px tetap), `RootLayout`, `ProtectedRoute`, `ErrorBoundary`, `NotFoundPage`, `router/index.jsx`, dan seluruh rute placeholder terverifikasi lewat `npm --prefix client run build` tanpa error.

---

## 3. Yang Belum Selesai
- **Fase 2 — Fondasi Frontend:**
  - Task 5: `LoginPage` penuh (sesuai Figma & terhubung ke backend) dan halaman preview `/_komponen`.
  - Task 6: Unit test Vitest + React Testing Library (`Button`, `Input`, `Chip`, `ProtectedRoute`).
  - Task 7: Verifikasi browser 1280 px, skor kontras warna, pembaruan `README.md`, `doc/ASSUMPTIONS.md`, `doc/BACKLOG.md`.
- **Fase 3–6:** Fitur Warga, Pemeriksaan & Logbook, serta Uji Akhir & Opsional.

---

## 4. File yang Terakhir Diubah
- `client/src/components/layout/SidebarKader.jsx`, `ProtectedRoute.jsx`
- `client/src/layouts/RootLayout.jsx`
- `client/src/ErrorBoundary.jsx`
- `client/src/pages/{BerandaPage,CariWargaPage,RegistrasiWargaPage,ProfilWargaPage,PeriksaWargaPage,LogbookPage,AkunPage,NotFoundPage,LoginPage,KomponenPreviewPage}.jsx`
- `client/src/router/index.jsx`, `client/src/main.jsx`
- `doc/PROGRESS.md`

---

## 5. Langkah Berikutnya
- Mengerjakan **Task 5**: melengkapi `LoginPage.jsx` semirip Figma (`Login Kader Posyandu — CareLog.png`) serta `KomponenPreviewPage.jsx` (`/_komponen`), lalu commit.

---

## 6. Asumsi atau Masalah yang Terbuka
- `client/.gitignore` masih berstatus *modified* (unstaged) dari perubahan lokal sebelumnya dan sengaja tidak di-commit.
- Penyesuaian desain Figma vs `DESIGN-CareLog.md` & `AGENTS.md` akan dicatat rinci di `doc/ASSUMPTIONS.md` pada Task 7.
