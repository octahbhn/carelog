# Progress Kerja — CareLog

> Catatan: Sesuai arahan pemilik proyek, folder `doc/` berfungsi sebagai `docs/` sehingga file ini disimpan di `doc/PROGRESS.md`.

---

## 1. Fase dan Tugas yang Sedang Dikerjakan
- **Fase saat ini:** Fase 2 — Fondasi Frontend (`feat/fase-2-frontend-foundation`).
- **Tugas selesai baru saja:** Task 2 — Axios instance + interceptor 401 (`services/api.js`), Redux store (`app/store.js`), dan `authSlice.js`.

---

## 2. Yang Sudah Selesai dan Sudah Diuji
- **Fase 0 — Setup & Perencanaan:** selesai & teruji.
- **Fase 1 — Database PostgreSQL & Backend Express:** selesai & teruji (`26/26` skenario API lulus di port `5000`).
- **Fase 2 — Task 1:** branch `feat/fase-2-frontend-foundation`, aset logo Figma (`logo-big.png`, `logo-sm.png`), dan `client/.env` lokal.
- **Fase 2 — Task 2:** `client/src/services/api.js` (refresh 401 tunggal dengan `_retry` dan `refreshingPromise`, pengecualian `/auth/login`, `/auth/refresh`, `/auth/logout`), `client/src/app/store.js`, dan `client/src/features/auth/authSlice.js` (`loginUser`, `getCurrentUser` dengan `condition`, `logoutUser`, `rejectWithValue`). *(Belum diuji di browser; akan diuji bersama router & Login di Task 6–7).*

---

## 3. Yang Belum Selesai
- **Fase 2 — Fondasi Frontend:**
  - Task 3: 13 komponen UI dasar di `components/ui/`.
  - Task 4: `SidebarKader`, `RootLayout`, `ProtectedRoute`, `ErrorBoundary`, `NotFoundPage`, dan `router/index.jsx`.
  - Task 5: `LoginPage` dan halaman preview `/_komponen`.
  - Task 6: Unit test Vitest + React Testing Library (`Button`, `Input`, `Chip`, `ProtectedRoute`).
  - Task 7: Verifikasi browser 1280 px, skor kontras warna, pembaruan `README.md`, `doc/ASSUMPTIONS.md`, `doc/BACKLOG.md`.
- **Fase 3–6:** Fitur Warga, Pemeriksaan & Logbook, serta Uji Akhir & Opsional.

---

## 4. File yang Terakhir Diubah
- `client/src/services/api.js`
- `client/src/features/auth/authSlice.js`
- `client/src/app/store.js`
- `doc/PROGRESS.md`

---

## 5. Langkah Berikutnya
- Mengerjakan **Task 3**: membangun 13 komponen UI dasar di `client/src/components/ui/` sesuai `DESIGN-CareLog.md` §6 dan referensi Figma.

---

## 6. Asumsi atau Masalah yang Terbuka
- `client/.gitignore` masih berstatus *modified* (unstaged) dari perubahan lokal sebelumnya dan sengaja tidak di-commit.
- Penyesuaian desain Figma vs `DESIGN-CareLog.md` & `AGENTS.md` akan dicatat rinci di `doc/ASSUMPTIONS.md` pada Task 7.
