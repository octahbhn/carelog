# Progress Kerja — CareLog

> Catatan: Sesuai arahan pemilik proyek, folder `doc/` berfungsi sebagai `docs/` sehingga file ini disimpan di `doc/PROGRESS.md`.

---

## 1. Fase dan Tugas yang Sedang Dikerjakan
- **Fase saat ini:** Fase 3 — Pencarian Profil, Registrasi Warga, Profil Warga, dan Riwayat (`feat/fase-3-profil`).
- **Tugas selesai baru saja:** Task 6 — Mengimplementasikan `ProfilWargaPage.jsx` (`/warga/:id`) sesuai `DESIGN-CareLog (1).md` dan gaya komponen Figma, mengisi halaman sementara `PeriksaWargaPage.jsx` (`/warga/:id/periksa`), memverifikasi tab aktif `HeaderNav.jsx` di seluruh rute fase ini, dan mencatat susunan halaman Profil di `doc/ASSUMPTIONS.md`.

---

## 2. Yang Sudah Selesai dan Sudah Diuji
- **Fase 0, Fase 1, Fase 2:** selesai & teruji.
- **Fase 3 — Task 1:**
  - `wargaController.js` & `errorHandler.js` diperbarui.
  - Uji backend `npm --prefix server test` (`server/tests/warga.test.js`) dijalankan dan lulus memverifikasi `sudah_diperiksa_bulan_ini` bertipe boolean.
- **Fase 3 — Task 2:**
  - `useDebounce.js`, `umur.js`, `formatAngka.js`, `maskNik.js`, `wargaSlice.js`, `pemeriksaanSlice.js`, dan registrasinya di `app/store.js` diverifikasi sesuai spesifikasi & backend.
  - Unit test Vitest (`10` file, `28` test lulus) termasuk `umur.test.js`, `formatAngka.test.js`, `maskNik.test.js`, dan `wargaSlice.test.js` (mock API), serta `vite build` lulus.
- **Fase 3 — Task 3:**
  - `KartuWarga.jsx`, `GrafikTrenWarga.jsx`, `ModalDetailPemeriksaan.jsx` dibuat dan terverifikasi build/lint/test.
- **Fase 3 — Task 4:**
  - `client/src/pages/CariWargaPage.jsx` diimplementasikan untuk `/warga` dan `/warga?mode=periksa` beserta penyesuaian Figma di `doc/ASSUMPTIONS.md`.
- **Fase 3 — Task 5:**
  - `client/src/pages/RegistrasiWargaPage.jsx` diimplementasikan untuk `/warga/baru` beserta penyesuaian Figma di `doc/ASSUMPTIONS.md`.
- **Fase 3 — Task 6:**
  - `client/src/pages/ProfilWargaPage.jsx` (`/warga/:id`): tombol kembali, kartu identitas + toggle NIK, satu tombol Primary dinamis (`Catat Pemeriksaan Bulan Ini` / `Lihat Pemeriksaan Bulan Ini`), ringkasan pemeriksaan terakhir (`36px`) + kalimat selisih, `GrafikTrenWarga`, riwayat per bulan dengan `ModalDetailPemeriksaan`, dan keadaan kosong.
  - `client/src/pages/PeriksaWargaPage.jsx` (`/warga/:id/periksa`): halaman sementara dengan pesan fase berikutnya dan tombol kembali.

---

## 3. Yang Belum Selesai
- **Fase 3:**
  - Task 7: Seluruh unit test Fase 3 (`KartuWarga`, alur pencarian mock API, validasi registrasi + duplikasi, tab aktif 5 rute), `vite build`, checklist verifikasi manual + hitungan klik, serta pembaruan `README.md`, `doc/ASSUMPTIONS.md`, `doc/BACKLOG.md`, dan `doc/PROGRESS.md`.

---

## 4. File yang Terakhir Diubah
- `client/src/pages/ProfilWargaPage.jsx`
- `client/src/pages/PeriksaWargaPage.jsx`
- `doc/ASSUMPTIONS.md`
- `doc/PROGRESS.md`

---

## 5. Langkah Berikutnya
- Mengerjakan **Task 7**: menambahkan test `KartuWarga`, pencarian, registrasi, dan 5 rute `HeaderNav`, menyusun checklist manual + hitungan klik, serta memperbarui dokumentasi final Fase 3.

---

## 6. Asumsi atau Masalah yang Terbuka
- `AGENTS.md` dan `client/.gitignore` memiliki modifikasi lokal dari luar ruang lingkup tugas saat ini dan sengaja tidak ikut di-commit.
