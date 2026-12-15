# Product Backlog & Sprint Plan — CareLog

Dokumen ini berisi daftar kebutuhan **CareLog** (web pencatatan pemeriksaan Posyandu untuk Kader RW 03, Kelurahan Made, Surabaya) yang diturunkan dari batasan cakupan pada [AGENTS.md](../AGENTS.md) bagian B serta konteks riset pada [RESEARCH-SUMMARY.md](./research/RESEARCH-SUMMARY.md).

## Keterangan Prioritas (MoSCoW)

- **Must**: Fitur wajib MVP agar alur utama kader (*profile-centric*: login → cari/daftar warga → lihat profil & riwayat → catat pemeriksaan bulanan → pantau logbook) berjalan utuh dan siap diuji kegunaannya.
- **Should**: Fitur opsional bernilai tinggi yang dikerjakan **hanya** setelah seluruh item **Must** selesai dan lolos uji.
- **Could**: Fitur opsional tambahan jika masih tersedia kapasitas setelah **Must** dan **Should** tuntas.

---

## Product Backlog

| ID | User Story | Prioritas | Fase / Sprint | Kriteria Penerimaan Ringkas |
|---|---|---|---|---|
| US-01 | Sebagai kader, saya ingin login menggunakan akun kader agar hanya petugas berwenang yang dapat mengakses dan mencatat data warga. | Must | Fase 2 & Fase 3 | Form login dengan tombol "Tampilkan" kata sandi, JWT di HTTP-only cookie, endpoint privat dilindungi `verifyToken`, rute privat dilindungi `ProtectedRoute`, serta aksi "Keluar". |
| US-02 | Sebagai kader, saya ingin melihat Beranda berisi ringkasan pemeriksaan bulan berjalan dan tombol besar "Cari Warga" agar saya langsung mengetahui capaian bulan ini dan cepat memulai pencatatan. | Must | Fase 4 | Menampilkan jumlah warga terdaftar, sudah diperiksa, belum diperiksa, rincian per 4 kategori, dan satu tombol utama "Cari Warga". |
| US-03 | Sebagai kader, saya ingin mencari warga melalui satu kolom NIK atau nama serta filter kategori dengan hasil berupa kartu yang bisa ditekan seluruhnya agar saya tidak salah pilih dan cepat membuka profil warga. | Must | Fase 3 (Selesai) | Debounce pencarian 300 ms, filter kategori (Semua, Bayi/Balita, Remaja, Usia Produktif, Lansia), kartu hasil menampilkan identitas ringkas (NIK disamarkan), dan pesan jelas + tombol "Tambah Warga Baru" bila tidak ditemukan. |
| US-04 | Sebagai kader, saya ingin mendaftarkan warga baru satu kali saja dengan pengecekan duplikasi NIK dan saran kategori otomatis dari umur agar identitas warga tidak perlu diketik ulang setiap bulan. | Must | Fase 3 (Selesai) | Stepper 3 langkah (Identitas, Alamat, Ringkasan), validasi NIK 16 digit + cek duplikasi `GET /warga?q=<nik>` & `409`, tanggal lahir dengan date picker bawaan, saran kategori otomatis (manual untuk umur 5–9 tahun) yang tetap bisa diubah kader. |
| US-05 | Sebagai kader, saya ingin melihat Profil Warga beserta NIK tersamarkan (dengan tombol "Tampilkan"), umur otomatis, ringkasan pemeriksaan terakhir, riwayat pemeriksaan, dan grafik tren sederhana agar saya mudah memantau perkembangan warga sebelum mencatat data baru. | Must | Fase 3 (Selesai) | NIK tersamarkan secara default, toggle teks "Tampilkan NIK" / "Sembunyikan NIK", umur terhitung otomatis, ringkasan terakhir (36 px + kalimat selisih), riwayat per bulan + modal detail, grafik garis Recharts 1 ukuran per grafik dengan kalimat kesimpulan dan tabel alternatif. |
| US-06 | Sebagai kader, saya ingin mencatat pemeriksaan bulan berjalan melalui form bertahap (stepper) dengan kolom dinamis per kategori agar proses input lebih fokus dan bebas dari salah ketik. | Must | Fase 5 (`feat/fase-5-pemeriksaan`, Selesai) | Indikator teks "Langkah X dari Y", tombol "Kembali" (Outline) & "Lanjut" (Primary), field dinamis per 4 kategori dengan satuan di kanan input (`FieldAngka`), serta pembatasan 1 catatan per warga per bulan (`UNIQUE`). |
| US-07 | Sebagai kader, saya ingin mendapatkan validasi batas kewajaran angka, peringatan perubahan besar dari bulan lalu, dialog konfirmasi, dan pesan sukses yang jelas agar data pemeriksaan yang tersimpan akurat. | Must | Fase 5 (`feat/fase-5-pemeriksaan`, Selesai) | Nilai di luar rentang memblokir lanjut dengan pesan perbaikan (`validasi.js`); perubahan besar memunculkan peringatan yang bisa dikonfirmasi; dialog konfirmasi sebelum simpan; banner sukses + chip status netral (`Terisi` / `Perlu dicek ulang`). |
| US-08 | Sebagai kader, saya ingin membuka Logbook Bulanan berdasarkan bulan, tahun, dan kategori untuk melihat tabel warga yang sudah diperiksa, daftar warga belum hadir, dan grafik capaian satu tahun kalender agar rekap kegiatan bulanan terpantau rapi. | Must | Fase 4 (`feat/fase-4-logbook`, Selesai) | Filter bulan/tahun/kategori (4 kategori MVP + Semua), 4 kartu KPI capaian, grafik batang 1 tahun kalender CSS/SVG murni, tab "Sudah Diperiksa" (chip status netral), dan tab "Daftar Belum Hadir" dengan tombol cepat "Catat Pemeriksaan". |
| US-09 | Sebagai kader, saya ingin melihat indikator loading, pesan error yang membimbing, keadaan kosong yang ramah, dan tampilan aksesibel pada setiap halaman agar saya tidak bingung ketika data kosong atau koneksi bermasalah. | Must | Fase 3–6 | State loading, error, sukses, dan kosong konsisten di seluruh halaman; teks body 18 px (min 16 px); target sentuh ≥ 48–56 px; status selalu memakai warna + ikon + teks. |
| US-10 | Sebagai kader, saya ingin mengubah data pemeriksaan yang baru dicatat dalam batas waktu 7 hari agar saya dapat memperbaiki salah catat tanpa membuat data ganda. | Should | Fase 6 (Opsional) | Tombol "Lihat/Ubah Pemeriksaan Bulan Ini" mengizinkan pembaruan hanya jika usia catatan ≤ 7 hari dan tervalidasi di backend. |
| US-11 | Sebagai kader, saya ingin isian form pemeriksaan tersimpan otomatis sebagai draf di browser (`localStorage`) agar data tidak hilang jika halaman tidak sengaja tertutup. | Could | Fase 6 (Opsional) | Draf tersimpan lokal per warga/periode dan dihapus otomatis setelah simpan berhasil. |
| US-12 | Sebagai penguji/peneliti usability, saya ingin membuka halaman internal "Mode Uji Usability" agar skenario pengujian (waktu penyelesaian, keberhasilan, error) dapat dicatat secara terstruktur. | Could | Fase 6 (Opsional) | Halaman internal opsional untuk mendukung evaluasi usability testing (hanya bila seluruh fitur Must lolos). |
| EX-01 | *(Tambahan di luar cakupan kader, atas kesepakatan pemilik proyek)* Sebagai pemilik proyek/presenter, saya ingin menampilkan embed dashboard Tableau Public *"Prioritas Wilayah untuk Digitalisasi Posyandu"* di bagian bawah Dashboard agar konteks data publik BPS & Kemenkes Jawa Timur dapat ditinjau bersama aplikasi. | Tambahan (Disepakati) | `feat/analitik-embed` | Kartu di bagian bawah `BerandaPage.jsx` memakai `VITE_TABLEAU_URL` (fallback URL embed), keterangan sumber data publik BPS & Kemenkes, tautan `"Buka di tab baru"`, tinggi `780px`, indikator loading, serta pesan netral bila URL kosong. |

---

## Pembagian Sprint (Fase 0 – Fase 6)

| Fase / Sprint | Fokus Utama | Deliverable |
|---|---|---|
| **Fase 0 (Setup & Perencanaan)** | Fondasi repository, struktur folder monorepo, scaffold `client/` & `server/`, design tokens, dokumen backlog/asumsi, README awal. | **Selesai** — Branch `main`/`develop`/`feat/fase-0-setup`, hello client & server jalan, token `DESIGN-CareLog` terpasang, `doc/BACKLOG.md`, `doc/ASSUMPTIONS.md`, `README.md`. |
| **Fase 1 (Database & Backend Express)** | Skema relasional PostgreSQL (`users`, `warga`, `pemeriksaan`), seed data fiktif, autentikasi JWT HTTP-only cookie (`login`, `me`, `refresh`, `logout`), endpoint warga, pemeriksaan, dashboard, logbook, dan validasi server-side. | **Selesai** — `server/db/schema.sql`, `migrate.js`, `seed.js`, 13 endpoint `/api/*`, `verifyToken`, `errorHandler`, `server/requests.http`. |
| **Fase 2 (Fondasi Frontend, HeaderNav & Dashboard)** | Axios instance + interceptor 401 refresh tunggal, Redux store & `authSlice` & `dashboardSlice`, 13 komponen UI dasar sesuai `DESIGN.md` & Figma, `RootLayout` (sticky `HeaderNav` + footer + kontrol `A/A+/A++` & kontras tinggi), `ProtectedRoute`, `ErrorBoundary`, `router/index.jsx`, `LoginPage`, `BerandaPage` (Dashboard Operasional), `/_komponen`, dan unit test Vitest + RTL. | **Selesai & Terverifikasi** — `HeaderNav` sticky menggantikan sidebar, Dashboard Operasional terhubung ke API, `14/14` unit test Vitest lulus, dan verifikasi browser manual lolos. |
| **Fase 3 (Pencarian, Registrasi, Profil Warga & Riwayat)** | Pencarian global warga (`/warga` & `?mode=periksa`) dengan debounce + filter 4 kategori, registrasi warga baru 3 langkah (`/warga/baru`) + cek duplikasi NIK & saran kategori umur, Profil Warga (`/warga/:id`) dengan toggle NIK, ringkasan terakhir `36px`, grafik tren Recharts 1 ukuran per grafik + tabel alternatif, dan modal detail riwayat pemeriksaan. | **Selesai & Terverifikasi** — `wargaSlice`, `pemeriksaanSlice`, `KartuWarga`, `GrafikTrenWarga`, `ModalDetailPemeriksaan`, `CariWargaPage`, `RegistrasiWargaPage`, `ProfilWargaPage`, placeholder `PeriksaWargaPage`, unit/integration test client & server lulus, serta `vite build` sukses. |
| **Fase 4 (Logbook Bulanan Operasional)** | Halaman Logbook Bulanan (`/logbook`): `logbookSlice` (terhubung `/api/logbook` & `/api/logbook/tahunan` + fallback demo), filter bulan/tahun/4 kategori MVP, 4 kartu KPI capaian, grafik batang capaian 1 tahun kalender (CSS/SVG murni), serta 2 tab (`Sudah Diperiksa` & `Daftar Belum Hadir` + aksi cepat `/warga/:id/periksa`, mendukung `?tab=belum-hadir`). | **Selesai & Terverifikasi** — `logbookSlice.js`, `LogbookPage.jsx`, `logbookSlice.test.js`, `LogbookPage.test.jsx`, `oxlint` 0 error, `vite build` sukses, dan pembaruan `doc/BACKLOG.md` & `doc/ASSUMPTIONS.md`. |
| **Fase 5 (Stepper Pemeriksaan Dinamis)** | `useReducer` form stepper dinamis 3 langkah untuk 4 kategori (`/warga/:id/periksa`), `client/src/utils/validasi.js` (rentang kewajaran + peringatan perubahan bulan lalu), `createPemeriksaan` di `pemeriksaanSlice.js` + fallback mode demo, dialog konfirmasi, dan hasil simpan berstatus netral (`Terisi` / `Perlu dicek ulang`). | **Selesai & Terverifikasi** — `validasi.js`, `pemeriksaanSlice.js`, `PeriksaWargaPage.jsx`, unit test (`validasi.test.js`, `pemeriksaanSlice.test.js`, `PeriksaWargaPage.test.jsx`), `oxlint` 0 error, `vite build` sukses, serta pembaruan `doc/BACKLOG.md` & `doc/ASSUMPTIONS.md`. |
| **Fase 6 (Pengujian, Aksesibilitas & Opsional)** | Unit/component test (Vitest + React Testing Library), uji alur end-to-end di browser (1280 px, zoom 200%, console bersih), audit kontras/aksesibilitas, pembaruan dokumentasi final, serta fitur opsional (Should/Could) bila seluruh Must lolos. | Laporan uji, suite test lulus, `README.md` final, dan kandidat fitur opsional yang disetujui. |

---

## Di Luar Cakupan (Tidak Dibangun)

Sesuai `AGENTS.md` bagian B, fitur berikut **dilarang** dibuat maupun diberi placeholder/menu pada proyek ini:
- Peran Warga dan Puskesmas
- OTP WhatsApp
- KMS digital dan perhitungan status gizi / z-score (termasuk label seperti "Gizi kurang", "Stunting", "Hipertensi")
- Jadwal dan agenda Posyandu, notifikasi, rujukan, edukasi
- Ekspor laporan (Excel/CSV/PDF)
- Mode offline / PWA, antrean hari-H, multi-profil keluarga
- Text-to-speech, QR code, gamifikasi, serta diagnosis atau saran medis otomatis
