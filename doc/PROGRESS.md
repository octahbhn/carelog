# Progress Kerja — CareLog

> Catatan: Sesuai arahan pemilik proyek, folder `doc/` berfungsi sebagai `docs/` sehingga file ini disimpan di `doc/PROGRESS.md`.

---

## 1. Fase dan Tugas yang Sedang Dikerjakan
- **Fase saat ini:** Fase 3 — Pencarian Profil, Registrasi Warga, Profil Warga, dan Riwayat (`feat/fase-3-profil`) — **SELESAI**.
- **Tugas selesai baru saja:** Task 7 — Menambahkan unit & integration test (`KartuWarga.test.jsx`, `GrafikTrenWarga.test.jsx`, `CariWargaPage.test.jsx`, `RegistrasiWargaPage.test.jsx`, `ProfilWargaPage.test.jsx`, perluasan `HeaderNav.test.jsx` untuk 5+ rute), menjalankan seluruh test client (`15` file / `46` test lulus) dan server (`1` test lulus), `oxlint` (`0` error), `vite build` sukses, menghitung jumlah klik Dashboard → Profil (`2` klik), serta memperbarui `README.md`, `doc/ASSUMPTIONS.md`, `doc/BACKLOG.md`, dan `doc/PROGRESS.md`.

---

## 2. Yang Sudah Selesai dan Sudah Diuji
- **Fase 0, Fase 1, Fase 2:** selesai & teruji.
- **Fase 3 — Task 1:**
  - `wargaController.js` & `errorHandler.js` diperbarui.
  - Uji backend `npm --prefix server test` (`server/tests/warga.test.js`) dijalankan dan lulus memverifikasi `sudah_diperiksa_bulan_ini` bertipe boolean.
- **Fase 3 — Task 2:**
  - `useDebounce.js`, `umur.js` (ditambah validasi tanggal kalender), `formatAngka.js`, `maskNik.js` (ditambah guard `null`/`undefined`), `wargaSlice.js` (params query bersih), `pemeriksaanSlice.js`, dan registrasinya di `app/store.js` diverifikasi sesuai spesifikasi & backend.
  - Unit test Vitest (`umur.test.js`, `formatAngka.test.js`, `maskNik.test.js`, `wargaSlice.test.js`) lulus.
- **Fase 3 — Task 3:**
  - `KartuWarga.jsx`, `GrafikTrenWarga.jsx`, `ModalDetailPemeriksaan.jsx` dibuat dan diuji.
- **Fase 3 — Task 4:**
  - `client/src/pages/CariWargaPage.jsx` diimplementasikan untuk `/warga` dan `/warga?mode=periksa` beserta penyesuaian Figma di `doc/ASSUMPTIONS.md`.
- **Fase 3 — Task 5:**
  - `client/src/pages/RegistrasiWargaPage.jsx` diimplementasikan untuk `/warga/baru` beserta penyesuaian Figma di `doc/ASSUMPTIONS.md`.
- **Fase 3 — Task 6:**
  - `client/src/pages/ProfilWargaPage.jsx` (`/warga/:id`) dan halaman sementara `client/src/pages/PeriksaWargaPage.jsx` (`/warga/:id/periksa`) diimplementasikan, plus penyesuaian susunan halaman Profil di `doc/ASSUMPTIONS.md`.
- **Fase 3 — Task 7:**
  - Test client meningkat dari `28` test (`10` file) menjadi **`46` test (`15` file)** lulus seluruhnya (`KartuWarga.test.jsx`, `GrafikTrenWarga.test.jsx`, `CariWargaPage.test.jsx`, `RegistrasiWargaPage.test.jsx`, `ProfilWargaPage.test.jsx`, dan perluasan `HeaderNav.test.jsx`).
  - Test server `npm --prefix server test`: **`1/1` lulus**.
  - `npm --prefix client run lint` (`oxlint`): **`0` error** pada `64` file (`1` warning bawaan di `BerandaPage.jsx:74`).
  - `npm --prefix client run build` (`vite build`): **berhasil** (`dist/`).
  - Dokumentasi diperbarui: `README.md`, `doc/ASSUMPTIONS.md`, `doc/BACKLOG.md`, `doc/PROGRESS.md`.

---

## 3. Yang Belum Selesai
- **Fase 3:** Selesai seluruhnya (siap verifikasi manual di browser oleh pemilik proyek sebelum lanjut ke Fase 4).
- **Fase 4 (berikutnya):** Form Monthly Logbook (Stepper pemeriksaan dinamis 4 kategori + `client/src/utils/validasi.js`) dan halaman Logbook Bulanan (`/logbook`).

---

## 4. File yang Terakhir Diubah
- `client/src/vitest.setup.js`
- `client/src/components/layout/__tests__/HeaderNav.test.jsx`
- `client/src/components/warga/__tests__/KartuWarga.test.jsx`
- `client/src/components/warga/__tests__/GrafikTrenWarga.test.jsx`
- `client/src/pages/__tests__/CariWargaPage.test.jsx`
- `client/src/pages/__tests__/RegistrasiWargaPage.test.jsx`
- `client/src/pages/__tests__/ProfilWargaPage.test.jsx`
- `README.md`
- `doc/ASSUMPTIONS.md`
- `doc/BACKLOG.md`
- `doc/PROGRESS.md`

---

## 5. Langkah Berikutnya
- Pemilik proyek menjalankan verifikasi manual checklist Fase 3 di browser (desktop 1280 px, console bersih), lalu memulai **Fase 4** (Form Stepper Pemeriksaan & Logbook Bulanan) di percakapan/sesi berikutnya.

---

## 6. Asumsi atau Masalah yang Terbuka
- `AGENTS.md` dan `client/.gitignore` memiliki modifikasi lokal dari luar ruang lingkup tugas saat ini dan sengaja tidak ikut di-commit.

---

## 7. Checklist Verifikasi Manual & Hitungan Klik (Fase 3)
1. **Hitungan klik dari Dashboard (`/`) sampai Profil Warga (`/warga/:id`) terbuka:**
   - **Jalur utama (pencarian):** `2 klik` — (1) klik `"Cari Warga"` di Dashboard → ketik nama/NIK (otomatis cari via debounce 300 ms tanpa klik tambahan) → (2) klik kartu warga `KartuWarga` → Profil Warga terbuka. *(Target `2 klik` tercapai).*
   - **Jalur pintas (aktivitas terkini):** `1 klik` — klik `"Detail"` pada tabel Aktivitas Pemeriksaan Terkini di Dashboard → Profil Warga terbuka.
2. **Checklist Verifikasi Manual di Browser (1280 px):**
   - [ ] Login kader → buka `/warga`, cari warga dengan **16 digit NIK** dan dengan **sebagian nama**.
   - [ ] Uji semua tombol **filter kategori** (`Semua`, `Bayi/Balita`, `Remaja`, `Usia Produktif`, `Lansia`) & paginasi.
   - [ ] Klik salah satu kartu warga → pastikan **Profil Warga** (`/warga/:id`) terbuka, uji tombol `"Tampilkan NIK"` / `"Sembunyikan NIK"`, tombol aksi bulan ini, grafik tren (`Lihat sebagai tabel`), serta klik item riwayat untuk membuka **modal detail**.
   - [ ] Buka `/warga/baru`, uji **registrasi NIK baru** 3 langkah hingga diarahkan ke profil dengan banner hijau `"✔ Data berhasil disimpan"`.
   - [ ] Di `/warga/baru`, masukkan **NIK duplikat** yang sudah terdaftar → pastikan muncul peringatan beserta tombol menuju profil warga tersebut.
   - [ ] Periksa **tab aktif `HeaderNav`** di 5+ rute (`/`, `/warga`, `/warga/baru`, `/warga/:id`, `/warga?mode=periksa`, `/warga/:id/periksa`).
   - [ ] Buka DevTools Console → pastikan tidak ada error kritis saat navigasi seluruh alur Fase 3.
