# Progress Kerja — CareLog

> Catatan: Sesuai arahan pemilik proyek, folder `doc/` berfungsi sebagai `docs/` sehingga file ini disimpan di `doc/PROGRESS.md`.

---

## 1. Fase dan Tugas yang Sedang Dikerjakan
- **Fase saat ini:** Fase 3 — Pencarian Profil, Registrasi Warga, Profil Warga, dan Riwayat (`feat/fase-3-profil`).
- **Tugas selesai baru saja:** Task 1 — Menyiapkan branch `feat/fase-3-profil`, memperbarui `GET /api/warga` & `GET /api/warga/:id` dengan field boolean `sudah_diperiksa_bulan_ini`, menyertakan `existingWarga` pada `409` `POST /api/warga`, serta menambahkan uji backend `server/tests/warga.test.js`.

---

## 2. Yang Sudah Selesai dan Sudah Diuji
- **Fase 0, Fase 1, Fase 2:** selesai & teruji.
- **Fase 3 — Task 1:**
  - `wargaController.js` & `errorHandler.js` diperbarui.
  - Uji backend `npm --prefix server test` (`server/tests/warga.test.js`) dijalankan dan lulus memverifikasi `sudah_diperiksa_bulan_ini` bertipe boolean.

---

## 3. Yang Belum Selesai
- **Fase 3:**
  - Task 2: `useDebounce.js`, `umur.js`, `formatAngka.js`, `wargaSlice.js`, `pemeriksaanSlice.js`, dan registrasi di `store.js`.
  - Task 3: `KartuWarga.jsx`, `GrafikTrenWarga.jsx`, `ModalDetailPemeriksaan.jsx`.
  - Task 4: `CariWargaPage.jsx` (`/warga` & `?mode=periksa`).
  - Task 5: `RegistrasiWargaPage.jsx` (`/warga/baru`).
  - Task 6: `ProfilWargaPage.jsx` (`/warga/:id`) & halaman sementara `PeriksaWargaPage.jsx` (`/warga/:id/periksa`).
  - Task 7: Seluruh unit test Fase 3, `vite build`, pembaruan `README.md`, `doc/ASSUMPTIONS.md`, `doc/BACKLOG.md`, serta checklist verifikasi manual & hitungan jumlah klik.

---

## 4. File yang Terakhir Diubah
- `server/src/controllers/wargaController.js`
- `server/src/middleware/errorHandler.js`
- `server/package.json`
- `server/tests/warga.test.js`
- `doc/PROGRESS.md`

---

## 5. Langkah Berikutnya
- Mengerjakan **Task 2**: menulis `useDebounce.js`, `umur.js`, `formatAngka.js`, `wargaSlice.js`, `pemeriksaanSlice.js`, mendaftarkannya ke `store.js`, memperbarui `doc/PROGRESS.md`, lalu commit.

---

## 6. Asumsi atau Masalah yang Terbuka
- `AGENTS.md` dan `client/.gitignore` memiliki modifikasi lokal dari luar ruang lingkup tugas saat ini dan sengaja tidak ikut di-commit.
