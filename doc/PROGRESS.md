# Progress Kerja — CareLog

> Catatan: Sesuai arahan pemilik proyek, folder `doc/` berfungsi sebagai `docs/` sehingga file ini disimpan di `doc/PROGRESS.md`.

---

## 1. Fase dan Tugas yang Sedang Dikerjakan
- **Fase saat ini:** Fase 2 — Fondasi Frontend (`feat/fase-2-frontend-foundation`).
- **Tugas selesai baru saja:** Task 1 — Persiapan branch `feat/fase-2-frontend-foundation`, `client/.env`, serta salinan aset logo `Logo Big.png` dan `Logo Sm.png` ke `client/src/assets/`.

---

## 2. Yang Sudah Selesai dan Sudah Diuji
- **Fase 0 — Setup & Perencanaan:** selesai & teruji (`npm run build`, dev server client & server).
- **Fase 1 — Database PostgreSQL & Backend Express:** selesai & teruji (`26/26` skenario API lulus terhadap server berjalan di port `5000`, termasuk `401`, `409`, `422`, warning perubahan besar, dashboard, dan logbook; DB di-seed ulang ke 30 warga fiktif).
- **Fase 2 — Task 1:** aset logo Figma (`logo-big.png`, `logo-sm.png`) tersalin ke `client/src/assets/` dan `client/.env` disiapkan lokal (tidak di-commit).

---

## 3. Yang Belum Selesai
- **Fase 2 — Fondasi Frontend:**
  - Task 2: `services/api.js` (Axios instance + interceptor 401), `app/store.js`, `features/auth/authSlice.js`.
  - Task 3: 13 komponen UI dasar di `components/ui/`.
  - Task 4: `SidebarKader`, `RootLayout`, `ProtectedRoute`, `ErrorBoundary`, `NotFoundPage`, dan `router/index.jsx`.
  - Task 5: `LoginPage` dan halaman preview `/_komponen`.
  - Task 6: Unit test Vitest + React Testing Library (`Button`, `Input`, `Chip`, `ProtectedRoute`).
  - Task 7: Verifikasi browser 1280 px, skor kontras warna, pembaruan `README.md`, `doc/ASSUMPTIONS.md`, `doc/BACKLOG.md`.
- **Fase 3–6:** Fitur Warga, Pemeriksaan & Logbook, serta Uji Akhir & Opsional.

---

## 4. File yang Terakhir Diubah
- `client/src/assets/logo-big.png` (disalin dari `doc/figma/Logo Big.png`)
- `client/src/assets/logo-sm.png` (disalin dari `doc/figma/Logo Sm.png`)
- `client/.env` (dibuat lokal dari `.env.example`, diabaikan Git)
- `doc/PROGRESS.md`

---

## 5. Langkah Berikutnya
- Mengerjakan **Task 2**: mengimplementasikan `client/src/services/api.js`, `client/src/app/store.js`, dan `client/src/features/auth/authSlice.js`, lalu memperbarui `doc/PROGRESS.md` dan commit.

---

## 6. Asumsi atau Masalah yang Terbuka
- `client/.gitignore` masih berstatus *modified* (unstaged) dari perubahan lokal sebelumnya dan sengaja tidak di-commit.
- Penyesuaian desain Figma vs `DESIGN-CareLog.md` & `AGENTS.md` (sidebar 260 px, login username + kata sandi tombol teks "Tampilkan", serta penyaringan konten di luar cakupan MVP) akan dicatat di `doc/ASSUMPTIONS.md`.
