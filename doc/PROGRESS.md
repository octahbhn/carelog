# Progress Kerja — CareLog

> Catatan: Sesuai arahan pemilik proyek, folder `doc/` berfungsi sebagai `docs/` sehingga file ini disimpan di `doc/PROGRESS.md`.

---

## 1. Fase dan Tugas yang Sedang Dikerjakan
- **Fase saat ini:** Fase 2 — Fondasi Frontend (`feat/fase-2-frontend-foundation`).
- **Status Fase 2:** Implementasi kode, unit test Vitest (`10/10` lulus), build produksi (`2.52s`), dan audit kontras WCAG AA/AAA selesai. Verifikasi UI melalui `browser` agent tertunda karena Chrome remote debugging belum aktif di mesin lokal.

---

## 2. Yang Sudah Selesai dan Sudah Diuji
- **Fase 0 — Setup & Perencanaan:** selesai & teruji.
- **Fase 1 — Database PostgreSQL & Backend Express:** selesai & teruji (`26/26` skenario API lulus di port `5000`).
- **Fase 2 — Fondasi Frontend:**
  - Task 1: aset logo Figma (`logo-big.png`, `logo-sm.png`) dan `client/.env`.
  - Task 2: `services/api.js` (Axios + interceptor 401 refresh tunggal), `app/store.js`, `features/auth/authSlice.js`.
  - Task 3: 13 komponen UI dasar (`Button`, `Input`, `FieldAngka`, `SelectTanggal`, `Chip`, `Kartu`, `Dialog`, `Toast`, `PesanError`, `KeadaanKosong`, `Spinner`, `Skeleton`, `Stepper`).
  - Task 4: `SidebarKader` (260 px tetap), `RootLayout`, `ProtectedRoute`, `ErrorBoundary`, `NotFoundPage`, placeholder halaman, dan `router/index.jsx`.
  - Task 5: `LoginPage` (sesuai Figma + `DESIGN.md` §6.13, terhubung ke backend) dan halaman preview sementara `/_komponen`.
  - Task 6: **10/10 unit test Vitest + React Testing Library lulus** (`Button`, `Input`, `Chip`, `ProtectedRoute`) + `vite build` lulus (`2.52s`).
  - Task 7 (sebagian): Skor kontras warna seluruh pasangan utama & semantik dihitung dan **semua lolos WCAG AA (≥ 4.5:1)**, dengan teks utama `#12303F` dan `#16587B` lolos **AAA (≥ 7:1)**. `doc/ASSUMPTIONS.md`, `doc/BACKLOG.md`, dan `README.md` diperbarui.

---

## 3. Yang Belum Selesai
- **Verifikasi Browser Agent (Task 7):** belum dapat berjalan karena koneksi ke Chrome DevTools gagal (`DevToolsActivePort` tidak ditemukan di `C:\Users\LENOVO\AppData\Local\Google\Chrome\User Data\DevToolsActivePort`).
- **Fase 3–6:** Implementasi halaman Beranda, Cari Warga, Registrasi Warga Baru, Profil Warga, Stepper Pemeriksaan Dinamis, Logbook Bulanan, dan Uji Akhir.

---

## 4. File yang Terakhir Diubah
- `doc/ASSUMPTIONS.md`
- `doc/BACKLOG.md`
- `README.md`
- `doc/PROGRESS.md`

---

## 5. Langkah Berikutnya
1. Pengguna mengaktifkan remote debugging di Chrome (`chrome://inspect/#remote-debugging`) atau memverifikasi manual di `http://localhost:5173`.
2. Setelah Chrome DevTools siap, jalankan verifikasi browser agent pada viewport `1280×800` untuk skenario login salah, login benar, refresh sesi, `/_komponen`, logout, dan proteksi `/warga`.
3. Setelah Fase 2 terverifikasi penuh, lanjut ke perencanaan **Fase 3**.

---

## 6. Asumsi atau Masalah yang Terbuka
- **Kendala Browser Agent:** `Could not find DevToolsActivePort for chrome at C:\Users\LENOVO\AppData\Local\Google\Chrome\User Data\DevToolsActivePort (ENOENT)`.
- `client/.gitignore` masih berstatus *modified* (unstaged) dari perubahan lokal sebelumnya dan sengaja tidak di-commit.
