# Progress Kerja — CareLog

> Catatan: Sesuai arahan pemilik proyek, folder `doc/` berfungsi sebagai `docs/` sehingga file ini disimpan di `doc/PROGRESS.md`.

---

## 1. Fase dan Tugas yang Sedang Dikerjakan
- **Fase saat ini:** Fase 2 — Fondasi Frontend, HeaderNav & Dashboard (**Selesai & Terverifikasi**; siap masuk perencanaan Fase 3).
- **Branch aktif:** `feat/fase-2-frontend-foundation`

---

## 2. Yang Sudah Selesai dan Sudah Diuji
- **Fase 0 — Setup & Perencanaan:** selesai & teruji (`npm run build`, dev server client & server).
- **Fase 1 — Database PostgreSQL & Backend Express:** selesai & teruji (`26/26` skenario API lulus di port `5000`).
- **Fase 2 — Fondasi Frontend, HeaderNav & Dashboard:**
  - `HeaderNav` sticky (logo + CareLog, 4 tab urutan tetap: Dashboard Operasional, Pencarian & Registrasi, Pemeriksaan, Logbook; `Ukuran: A A+ A++` di `localStorage`; tombol `Kontras` toggle kelas `.high-contrast`; kartu kader `/akun`; tombol `Keluar`). `SidebarKader.jsx` dihapus total.
  - `RootLayout` (HeaderNav + konten maks `1200px` padding `32px` di atas `#F5EEDD` + footer dengan `Panduan Bantuan Kader`).
  - `LoginPage` sesuai Figma + `DESIGN.md` §6.13, halaman preview sementara `/_komponen`, serta `BerandaPage` (`/` Dashboard Operasional terhubung ke API `/dashboard/ringkasan` & `/logbook`).
  - **Unit test Vitest + RTL (`6 file, 14 test lulus`):** `Button`, `Input`, `Chip`, `ProtectedRoute`, `HeaderNav`, dan `RootLayout`.
  - **Build produksi Vite:** sukses dalam `1.52s`.
  - **Verifikasi Browser Fase 2 (dilakukan manual oleh pengguna pada viewport 1280 px):** seluruh butir verifikasi (login salah/benar, proteksi `/warga`, pertahanan sesi saat refresh, logout, `HeaderNav`, Dashboard, dan `/_komponen`) dinyatakan **lolos**; browser agent dilewati.
  - `doc/DESIGN-CareLog (1).md` §5.2, `doc/ASSUMPTIONS.md`, `doc/BACKLOG.md`, dan `README.md` telah diperbarui.

---

## 3. Yang Belum Selesai
- **Fase 3–6:** Implementasi halaman Cari Warga penuh, Registrasi Warga Baru, Profil Warga, Stepper Pemeriksaan Dinamis + `validasi.js` frontend, Logbook Bulanan + grafik Recharts, serta Uji Akhir.

---

## 4. File yang Terakhir Diubah
- `doc/PROGRESS.md`
- `doc/BACKLOG.md`

---

## 5. Langkah Berikutnya
- Membuat **Implementation Plan & Task List Fase 3** (fitur Pencarian Warga, Registrasi Warga Baru, dan Profil Warga) sesuai `AGENTS.md` bagian F.1 dan menunggu persetujuan pengguna.

---

## 6. Asumsi atau Masalah yang Terbuka
- `client/.gitignore` masih berstatus *modified* (unstaged) dari perubahan lokal sebelumnya dan sengaja tidak di-commit.
- Seluruh asumsi domain & penyesuaian Figma vs `DESIGN-CareLog.md` tercatat di `doc/ASSUMPTIONS.md`.
