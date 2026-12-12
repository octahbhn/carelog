# Progress Kerja — CareLog

> Catatan: Sesuai arahan pemilik proyek, folder `doc/` berfungsi sebagai `docs/` sehingga file ini disimpan di `doc/PROGRESS.md`.

---

## 1. Fase dan Tugas yang Sedang Dikerjakan
- **Fase saat ini:** Fase 3 — Pencarian Profil, Registrasi Warga, Profil Warga, dan Riwayat (`feat/fase-3-profil`).
- **Tugas selesai baru saja:** Task 3 — Membuat komponen domain `KartuWarga.jsx`, `GrafikTrenWarga.jsx` (Recharts), dan `ModalDetailPemeriksaan.jsx` sesuai desain `DESIGN-CareLog (1).md` dan Figma dalam cakupan MVP, mencatat penyesuaian Figma di `doc/ASSUMPTIONS.md`, serta memverifikasi `vitest`, `oxlint`, dan `vite build`.

---

## 2. Yang Sudah Selesai dan Sudah Diuji
- **Fase 0, Fase 1, Fase 2:** selesai & teruji.
- **Fase 3 — Task 1:**
  - `wargaController.js` & `errorHandler.js` diperbarui.
  - Uji backend `npm --prefix server test` (`server/tests/warga.test.js`) dijalankan dan lulus memverifikasi `sudah_diperiksa_bulan_ini` bertipe boolean.
- **Fase 3 — Task 2:**
  - `useDebounce.js`, `umur.js` (ditambah validasi tanggal kalender), `formatAngka.js`, `maskNik.js` (ditambah guard `null`/`undefined`), `wargaSlice.js` (params query bersih), `pemeriksaanSlice.js`, dan registrasinya di `app/store.js` diverifikasi sesuai spesifikasi & backend.
  - Unit test Vitest (`10` file, `28` test lulus) termasuk `umur.test.js`, `formatAngka.test.js`, `maskNik.test.js`, dan `wargaSlice.test.js` (mock API), serta `vite build` lulus.
- **Fase 3 — Task 3:**
  - `client/src/components/warga/KartuWarga.jsx` (kartu dapat ditekan seluruhnya, NIK tersamarkan, umur, kategori, wali/RT-RW, chip status netral bulan ini).
  - `client/src/components/warga/GrafikTrenWarga.jsx` (Recharts garis 3 px `#16587B`, titik besar, sumbu ≥ 16 px, 1 metrik per grafik, kalimat kesimpulan netral, toggle `"Lihat sebagai tabel"`).
  - `client/src/components/pemeriksaan/ModalDetailPemeriksaan.jsx` (modal detail pemeriksaan dinamis sesuai kategori warga tanpa label diagnosis atau fitur di luar cakupan).
  - `doc/ASSUMPTIONS.md` diperbarui dengan catatan penyesuaian Figma Task 3.

---

## 3. Yang Belum Selesai
- **Fase 3:**
  - Task 4: `CariWargaPage.jsx` (`/warga` & `?mode=periksa`).
  - Task 5: `RegistrasiWargaPage.jsx` (`/warga/baru`).
  - Task 6: `ProfilWargaPage.jsx` (`/warga/:id`) & halaman sementara `PeriksaWargaPage.jsx` (`/warga/:id/periksa`).
  - Task 7: Seluruh unit test Fase 3, `vite build`, pembaruan `README.md`, `doc/ASSUMPTIONS.md`, `doc/BACKLOG.md`, serta checklist verifikasi manual & hitungan jumlah klik.

---

## 4. File yang Terakhir Diubah
- `client/src/components/warga/KartuWarga.jsx`
- `client/src/components/warga/GrafikTrenWarga.jsx`
- `client/src/components/pemeriksaan/ModalDetailPemeriksaan.jsx`
- `doc/ASSUMPTIONS.md`
- `doc/PROGRESS.md`

---

## 5. Langkah Berikutnya
- Mengerjakan **Task 4**: mengimplementasikan halaman pencarian `CariWargaPage.jsx` (`/warga` dan mode `?mode=periksa`).

---

## 6. Asumsi atau Masalah yang Terbuka
- `AGENTS.md` dan `client/.gitignore` memiliki modifikasi lokal dari luar ruang lingkup tugas saat ini dan sengaja tidak ikut di-commit.
