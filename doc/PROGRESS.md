# Progress Kerja — CareLog

> Catatan: Sesuai arahan pemilik proyek, folder `doc/` berfungsi sebagai `docs/` sehingga file ini disimpan di `doc/PROGRESS.md`.

---

## 1. Fase dan Tugas yang Sedang Dikerjakan
- **Fase saat ini:** Fase 3 — Pencarian Profil, Registrasi Warga, Profil Warga, dan Riwayat (`feat/fase-3-profil`).
- **Tugas selesai baru saja:** Task 2 — Memverifikasi & menyempurnakan `useDebounce.js`, `umur.js`, `formatAngka.js`, `maskNik.js`, `wargaSlice.js`, `pemeriksaanSlice.js`, dan `app/store.js`, serta menambahkan unit test (`umur.test.js`, `formatAngka.test.js`, `maskNik.test.js`, `wargaSlice.test.js`) dan memverifikasi `vitest` (28/28 lulus) + `vite build`.

---

## 2. Yang Sudah Selesai dan Sudah Diuji
- **Fase 0, Fase 1, Fase 2:** selesai & teruji.
- **Fase 3 — Task 1:**
  - `wargaController.js` & `errorHandler.js` diperbarui.
  - Uji backend `npm --prefix server test` (`server/tests/warga.test.js`) dijalankan dan lulus memverifikasi `sudah_diperiksa_bulan_ini` bertipe boolean.
- **Fase 3 — Task 2:**
  - `useDebounce.js`, `umur.js` (ditambah validasi tanggal kalender), `formatAngka.js`, `maskNik.js` (ditambah guard `null`/`undefined`), `wargaSlice.js` (params query bersih), `pemeriksaanSlice.js`, dan registrasinya di `app/store.js` diverifikasi sesuai spesifikasi & backend.
  - Unit test Vitest (`10` file, `28` test lulus) termasuk `umur.test.js`, `formatAngka.test.js`, `maskNik.test.js`, dan `wargaSlice.test.js` (mock API), serta `vite build` lulus.

---

## 3. Yang Belum Selesai
- **Fase 3:**
  - Task 3: `KartuWarga.jsx`, `GrafikTrenWarga.jsx`, `ModalDetailPemeriksaan.jsx`.
  - Task 4: `CariWargaPage.jsx` (`/warga` & `?mode=periksa`).
  - Task 5: `RegistrasiWargaPage.jsx` (`/warga/baru`).
  - Task 6: `ProfilWargaPage.jsx` (`/warga/:id`) & halaman sementara `PeriksaWargaPage.jsx` (`/warga/:id/periksa`).
  - Task 7: Seluruh unit test Fase 3, `vite build`, pembaruan `README.md`, `doc/ASSUMPTIONS.md`, `doc/BACKLOG.md`, serta checklist verifikasi manual & hitungan jumlah klik.

---

## 4. File yang Terakhir Diubah
- `client/src/utils/umur.js`
- `client/src/utils/formatAngka.js`
- `client/src/utils/maskNik.js`
- `client/src/features/warga/wargaSlice.js`
- `client/src/utils/__tests__/umur.test.js`
- `client/src/utils/__tests__/formatAngka.test.js`
- `client/src/utils/__tests__/maskNik.test.js`
- `client/src/features/warga/__tests__/wargaSlice.test.js`
- `doc/PROGRESS.md`

---

## 5. Langkah Berikutnya
- Mengerjakan **Task 3**: membuat komponen `KartuWarga.jsx`, `GrafikTrenWarga.jsx` (Recharts), dan `ModalDetailPemeriksaan.jsx`.

---

## 6. Asumsi atau Masalah yang Terbuka
- `AGENTS.md` dan `client/.gitignore` memiliki modifikasi lokal dari luar ruang lingkup tugas saat ini dan sengaja tidak ikut di-commit.
