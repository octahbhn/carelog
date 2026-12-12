# Progress Kerja — CareLog

> Catatan: Sesuai arahan pemilik proyek, folder `doc/` berfungsi sebagai `docs/` sehingga file ini disimpan di `doc/PROGRESS.md`.

---

## 1. Fase dan Tugas yang Sedang Dikerjakan
- **Fase saat ini:** Fase 3 — Pencarian Profil, Registrasi Warga, Profil Warga, dan Riwayat (`feat/fase-3-profil`).
- **Tugas selesai baru saja:** Task 4 — Mengimplementasikan halaman pencarian & mode pemeriksaan pada `CariWargaPage.jsx` (`/warga` dan `/warga?mode=periksa`) dengan debounce 300 ms, filter 4 kategori + Semua, paginasi, serta seluruh state loading/kosong/tidak ditemukan/error.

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

---

## 3. Yang Belum Selesai
- **Fase 3:**
  - Task 5: `RegistrasiWargaPage.jsx` (`/warga/baru`).
  - Task 6: `ProfilWargaPage.jsx` (`/warga/:id`) & halaman sementara `PeriksaWargaPage.jsx` (`/warga/:id/periksa`).
  - Task 7: Seluruh unit test Fase 3, `vite build`, pembaruan `README.md`, `doc/ASSUMPTIONS.md`, `doc/BACKLOG.md`, serta checklist verifikasi manual & hitungan jumlah klik.

---

## 4. File yang Terakhir Diubah
- `client/src/pages/CariWargaPage.jsx`
- `doc/ASSUMPTIONS.md`
- `doc/PROGRESS.md`

---

## 5. Langkah Berikutnya
- Mengerjakan **Task 5**: mengimplementasikan `RegistrasiWargaPage.jsx` (`/warga/baru`) dengan stepper 3 langkah, cek duplikasi NIK, dan saran kategori otomatis umur.

---

## 6. Asumsi atau Masalah yang Terbuka
- `AGENTS.md` dan `client/.gitignore` memiliki modifikasi lokal dari luar ruang lingkup tugas saat ini dan sengaja tidak ikut di-commit.
