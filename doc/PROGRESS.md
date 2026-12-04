# Progress Kerja — CareLog

> Catatan: Sesuai arahan pemilik proyek, folder `doc/` berfungsi sebagai `docs/` sehingga file ini disimpan di `doc/PROGRESS.md`.

---

## 1. Fase dan Tugas yang Sedang Dikerjakan
- **Fase saat ini:** Fase 2 — Fondasi Frontend, HeaderNav & Dashboard (`feat/fase-2-frontend-foundation`).
- **Tugas selesai baru saja:** Mengganti seluruh layout sidebar menjadi header navigasi atas (`HeaderNav` sticky), menambahkan kontrol ukuran teks (`A / A+ / A++`) + mode kontras tinggi, footer + dialog `Panduan Bantuan Kader`, dan mengimplementasikan halaman **Dashboard Operasional** (`/`) terhubung ke API.

---

## 2. Yang Sudah Selesai dan Sudah Diuji
- **Fase 0 — Setup & Perencanaan:** selesai & teruji.
- **Fase 1 — Database PostgreSQL & Backend Express:** selesai & teruji (`26/26` skenario API lulus).
- **Fase 2 — Fondasi Frontend & Revisi Header Atas + Dashboard:**
  - `HeaderNav` sticky (logo + CareLog, 4 tab urutan tetap: Dashboard Operasional, Pencarian & Registrasi, Pemeriksaan, Logbook; `Ukuran: A A+ A++` di `localStorage`; tombol `Kontras` toggle kelas `.high-contrast`; kartu kader `/akun`; tombol `Keluar`). `SidebarKader.jsx` dihapus total.
  - `RootLayout` (HeaderNav + konten maks `1200px` padding `32px` di atas `#F5EEDD` + footer dengan `Panduan Bantuan Kader`).
  - `BerandaPage` (`/`): judul `Dashboard Operasional`, tombol `Daftarkan Warga Baru` & `Cari Warga`, 3 kartu ringkasan (Total + rincian 4 kategori, Sudah Diperiksa + persentase + progress bar, Belum Diperiksa + tautan belum hadir), serta tabel `Aktivitas Pemeriksaan Terkini` (5 baris/halaman, cari, paginasi, chip `Terisi` / `Perlu dicek ulang`, tombol `Detail`).
  - **Unit test Vitest + RTL (`6 file, 14 test lulus`):** `Button`, `Input`, `Chip`, `ProtectedRoute`, `HeaderNav`, dan `RootLayout`.
  - **Build produksi Vite:** sukses dalam `1.52s`.
  - `doc/DESIGN-CareLog (1).md` §5.2, `doc/ASSUMPTIONS.md`, `doc/BACKLOG.md`, dan `README.md` telah diperbarui.

---

## 3. Yang Belum Selesai
- Verifikasi visual & tangkapan layar pada viewport `1280 px` (Dashboard, Cari Warga aktif, Logbook aktif) melalui `browser` agent tertunda karena Chrome remote debugging belum aktif (`DevToolsActivePort` tidak ditemukan di `C:\Users\LENOVO\AppData\Local\Google\Chrome\User Data\DevToolsActivePort`).
- **Fase 3–6:** Halaman Cari Warga penuh, Registrasi Warga Baru, Profil Warga, Stepper Pemeriksaan Dinamis, Logbook Bulanan, dan Uji Akhir.

---

## 4. File yang Terakhir Diubah
- `client/src/components/layout/HeaderNav.jsx` (baru; `SidebarKader.jsx` dihapus)
- `client/src/layouts/RootLayout.jsx`, `client/src/index.css`
- `client/src/features/dashboard/dashboardSlice.js`, `client/src/app/store.js`
- `client/src/utils/{maskNik,formatTanggal}.js`
- `client/src/pages/{BerandaPage,CariWargaPage}.jsx`
- `client/src/components/layout/__tests__/HeaderNav.test.jsx`, `client/src/layouts/__tests__/RootLayout.test.jsx`
- `doc/{DESIGN-CareLog (1).md,ASSUMPTIONS.md,BACKLOG.md,PROGRESS.md}`, `README.md`

---

## 5. Langkah Berikutnya
1. Menjalankan server backend (`5000`) & frontend (`5173`) lalu memverifikasi tampilan `1280 px` + mengambil tangkapan layar Dashboard, Cari Warga aktif, dan Logbook aktif.
2. Menyusun tabel perbandingan hasil implementasi terhadap mockup Figma.

---

## 6. Asumsi atau Masalah yang Terbuka
- `client/.gitignore` masih berstatus *modified* (unstaged) dari perubahan lokal sebelumnya dan sengaja tidak di-commit.
