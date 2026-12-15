# Asumsi dan Hal yang Belum Dikonfirmasi — CareLog

Dokumen ini mencatat seluruh asumsi default dan penyesuaian ruang lingkup dari `AGENTS.md`, `doc/PRD-CareLog-v1.1 (1).md`, `doc/DESIGN-CareLog (1).md`, dan `doc/research/RESEARCH-SUMMARY.md` yang belum dikonfirmasi secara langsung oleh pihak Puskesmas atau narasumber lapangan.

---

## 1. Asumsi Domain Data & Validasi

1. **Saran Kategori Otomatis Berdasarkan Umur**
   - Aturan sementara yang digunakan:
     - `0` sampai `< 5` tahun → **Bayi/Balita**
     - `10` sampai `18` tahun → **Remaja**
     - `19` sampai `59` tahun → **Usia Produktif**
     - `≥ 60` tahun → **Lansia**
     - `5` sampai `9` tahun → tidak diberi saran otomatis; kader memilih kategori secara manual.
   - Kategori tetap dapat diubah oleh kader saat registrasi warga baru.
   - **Status:** Belum dikonfirmasi bersama pihak Puskesmas Kelurahan Made.

2. **Batas Kewajaran Input & Peringatan Perubahan (`validasi.js`)**
   - Rentang nilai per kategori (contoh: Bayi/Balita BB 2–25 kg, TB 40–125 cm, dst.) dan ambang peringatan perubahan dari bulan sebelumnya (BB berubah > 4 kg atau > 10%; TB turun > 1 cm selain Lansia) adalah **batas kewajaran input untuk mencegah salah ketik, bukan standar klinis/medis**.
   - **Status:** Perlu dikonfirmasi bersama bidan/petugas Puskesmas.

3. **Status Pemeriksaan Netral (Tanpa Diagnosis)**
   - Antarmuka hanya menampilkan status kelengkapan/kewajaran input: `✔ Terisi`, `⚠ Perlu dicek ulang`, dan `● Belum diukur`.
   - Tidak ada perhitungan z-score, status gizi, atau klasifikasi tekanan darah karena hal tersebut berada di luar cakupan proyek.

4. **Satu Catatan Pemeriksaan per Warga per Bulan**
   - Diasumsikan seorang warga hanya dicatat **satu kali** per periode bulan dan tahun kalender pada Posyandu RW 03 (`UNIQUE (warga_id, periode_bulan, periode_tahun)`).

5. **Data Seed Fiktif**
   - Seluruh data contoh warga, NIK, dan hasil pemeriksaan pada `seed.sql` nantinya merupakan **data fiktif/rekaan** untuk keperluan pengembangan dan pengujian, bukan data asli warga Kelurahan Made.

---

## 2. Asumsi Ruang Lingkup & Desain Antarmuka

1. **Penyelarasan `AGENTS.md` vs `PRD-CareLog-v1.1`**
   - PRD asli mencakup tiga peran (Warga, Kader, Puskesmas), KMS digital, agenda, rujukan, dan mode offline/PWA.
   - Sesuai batasan ketat `AGENTS.md` bagian B untuk proyek mini Studi Independen ini, cakupan MVP dikunci **hanya pada peran Kader Posyandu** dengan fokus alur *profile-centric* (Beranda, Cari Warga, Registrasi, Profil & Riwayat, Stepper Monthly Logbook, Logbook Bulanan).

2. **Penyelarasan `DESIGN-CareLog` & `doc/figma/` vs Target Layar Desktop 1280 px (`AGENTS.md` E)**
   - **Navigasi (Header Atas):** Desktop memakai **header navigasi atas (`HeaderNav`)** sticky setinggi ~64 px (latar putih `#FFFFFF`, border bawah 1 px `#E8DFC8`) sesuai Figma (`Dashboard Operasional Kader.png`, `Pencarian Warga.png`, `Logbook & Riwayat Pemeriksaan Posyandu.png`) dan `AGENTS.md` bagian E yang telah diperbarui; **sidebar tidak dipakai**. Urutan tab tetap: *Dashboard Operasional* (`/`), *Pencarian & Registrasi* (`/warga`), *Pemeriksaan* (`/warga?mode=periksa`), *Logbook* (`/logbook`), disertai pengaturan `Ukuran: A A+ A++` (disimpan di `localStorage`), tombol `Kontras` (kelas `.high-contrast` pada `<html>`), kartu nama kader (`/akun`), dan tombol `Keluar`.
   - **Form Login & Registrasi Mandiri Kader (Terintegrasi Email):** Mockup Figma (`Login Kader Posyandu — CareLog.png`) menampilkan input *ID/Nomor Registrasi* + *PIN Akses 6 Digit*. Pada integrasi autentikasi penuh (`feat/lanjutan-carelog` mengadopsi `feat/auth-register-kader`), autentikasi memakai **Email + Kata Sandi** (`LoginPage.jsx` dan `RegisterPage.jsx`) dengan tombol teks **`"Tampilkan"` / `"Sembunyikan"`**, pembatasan peran otomatis `role = 'kader'`, verifikasi **`KADER_REGISTRATION_CODE`**, serta teks bantuan **`"Lupa kata sandi? Hubungi koordinator posyandu."`**. Kolom `username` di tabel `users` tetap dipertahankan sebagai nullable-safe kompatibilitas untuk akun lama, sementara akun baru memakai `email` unik (`001_add_email_to_users.sql`).
   - **Dashboard Operasional (`/`):** Mengikuti tata letak Figma khusus untuk fitur dalam cakupan `AGENTS.md` bagian B (kartu judul, tombol "Daftarkan Warga Baru" & "Cari Warga", 3 kartu ringkasan, dan tabel 5 aktivitas terkini dengan chip netral `✔ Terisi` / `⚠ Perlu dicek ulang`). Elemen Figma di luar cakupan (Gerbang Entri/QR, Perlu Tindak Lanjut, Petugas & Kader Aktif, Sinkronisasi PKM, Distribusi Gizi KMS, Logistik & PMT, Status Alur 5 Meja, kontrol cetak/unduh) tidak dibuat.
   - **Embed Dashboard Tableau Public (`BerandaPage.jsx`, tambahan di luar cakupan kader):** Atas kesepakatan pemilik proyek, ditambahkan satu kartu di bagian bawah Dashboard Operasional berjudul *"Prioritas Wilayah untuk Digitalisasi Posyandu"* yang memuat embed Tableau Public (`VITE_TABLEAU_URL` dengan fallback ke `https://public.tableau.com/shared/PGP6BWW8C?:showVizHome=no&:embed=true`). Dashboard ini memakai data publik BPS dan Kemenkes per kabupaten/kota Jawa Timur, bukan data warga CareLog.
   - **Kartu Warga & Modal Detail Pemeriksaan (Fase 3 Task 3):** Mengikuti tata letak `Pencarian Warga.png`, `Detail Aktivitas Pemeriksaan.png`, dan `Lihat Ringkasan Pemeriksaan.png` dengan mengeluarkan elemen di luar cakupan `AGENTS.md` bagian B: kategori *Ibu Hamil*, *Buku KIA*, filter *Status Hadir hari-H*, status gizi/KEK/kurva WHO, catatan diagnosis medis ("Hipertensi Kontrol Rutin", "Normal", "Gizi Baik"), status sinkronisasi SIMPUS, dan tombol *Cetak Detail*. Status pada kartu dan modal hanya memakai chip netral (`✔ Terisi`, `⚠ Perlu dicek ulang`, `● Belum diukur`).
   - **Halaman Pencarian Warga (`/warga`, Fase 3 Task 4):** Mengikuti `Pencarian Warga.png` dengan penyesuaian cakupan: tanpa badge pintasan keyboard `ALT + S`, tanpa angka jumlah per kategori di tombol filter (karena `GET /api/warga` mengembalikan total hasil terpaginasi), tanpa filter status hari-H, dan menambah banner arahan saat mode `?mode=periksa`.
   - **Halaman Registrasi Warga Baru (`/warga/baru`, Fase 3 Task 5):** Figma `Registrasi Warga Baru.png` menampilkan form satu halaman berisi *Ibu Hamil*, *Tempat Lahir*, *No. WhatsApp*, *Persetujuan Data Pribadi (Consent)* terpisah, serta panel *Ketentuan/Aktivitas Hari Ini/SOP*. Sesuai `AGENTS.md` bagian B–E dan `DESIGN-CareLog (1).md` §6.5, implementasi memakai **stepper 3 langkah** (`Identitas`, `Alamat`, `Ringkasan` seperti gaya stepper `Konfirmasi Data Warga.png`), 4 kategori MVP (`Bayi/Balita`, `Remaja`, `Usia Produktif`, `Lansia`), `nama_wali` khusus `Bayi/Balita`, tanpa field di luar cakupan (`Tempat Lahir`, `No. WhatsApp`, `Consent` terpisah, *Buku KIA*, *SatuSehat/Dukcapil*). Cek duplikasi NIK saat 16 angka terisi memakai endpoint `GET /api/warga?q=<nik>` yang sudah ada tanpa menambah endpoint baru.
   - **Halaman Profil Warga (`/warga/:id`, Fase 3 Task 6):** Belum tersedia frame penuh di `doc/figma/`, sehingga susunan halaman disusun dari token & komponen `DESIGN-CareLog (1).md` (kartu putih + border `#E8DFC8` di atas krem `#F5EEDD`, angka utama `36px` / `text-display`, chip status netral) serta gaya modal dari `Lihat Ringkasan Pemeriksaan.png` dan `Detail Aktivitas Pemeriksaan.png`. Susunan vertikalnya: tautan `"Kembali ke Pencarian"`, kartu identitas (dengan toggle `"Tampilkan NIK"`/`"Sembunyikan NIK"` dan satu tombol Primary `"Catat Pemeriksaan Bulan Ini"` atau `"Lihat Pemeriksaan Bulan Ini"`), kartu ringkasan pemeriksaan terakhir (+ kalimat selisih dibanding bulan lalu), `GrafikTrenWarga` (Recharts 1 ukuran per grafik + kalimat kesimpulan netral + `"Lihat sebagai tabel"`), daftar riwayat per bulan yang membuka `ModalDetailPemeriksaan`, dan keadaan kosong `"Belum ada riwayat. Data akan muncul setelah pemeriksaan pertama."`. Halaman `/warga/:id/periksa` sementara menampilkan pesan penunjuk Fase berikutnya.
   - **Verifikasi Alur & Hitungan Klik (Fase 3 Task 7):** Dari Dashboard (`/`), kader dapat membuka Profil Warga dalam **2 klik** melalui jalur utama (`Cari Warga` → ketik nama/NIK otomatis ter-debounce → klik kartu warga) atau **1 klik** langsung lewat tombol `Detail` pada tabel Aktivitas Pemeriksaan Terkini. Untuk pengujian Vitest di `jsdom`, ditambahkan stub `ResizeObserver` ringan pada `client/src/vitest.setup.js` agar `ResponsiveContainer` Recharts dapat dirender tanpa error.
   - **Halaman Logbook Bulanan (`/logbook`):** Mengikuti `Logbook & Riwayat Pemeriksaan Posyandu.png` dengan penyesuaian cakupan `AGENTS.md` bagian B–C dan kesepakatan pemilik proyek: tanpa tombol *Ekspor CSV/Excel/PDF*, tanpa *Cetak Form*, tanpa kategori *Ibu Hamil* (memakai 4 kategori resmi MVP + `Semua`), serta tanpa label status gizi/rujukan/diagnosis medis (memakai chip status netral `Terisi` / `Perlu dicek ulang`). Pada tab *Daftar Belum Hadir*, kolom yang ditampilkan adalah `Alamat / RT-RW` dan `Nama Orang Tua / Wali` sesuai struktur `logbookController.js` (karena nomor kontak/WhatsApp di luar cakupan), disertai tombol cepat `"Catat Pemeriksaan"`. Grafik capaian satu tahun kalender memakai diagram batang CSS/SVG murni, dan seluruh data diambil langsung dari backend PostgreSQL melalui `ProtectedRoute` tanpa fallback demo statis.
   - **Form Stepper Pemeriksaan (`/warga/:id/periksa`):** Mengikuti `Form Pemeriksaan Dinamis.png` dan `Validasi & Konfirmasi Hasil - High Fidelity.png` dengan penyesuaian cakupan `AGENTS.md` bagian B–C dan `server/db/schema.sql`: tekanan darah (`sistolik`/`diastolik`) hanya untuk kategori `usia_produktif` dan `lansia`, tanpa input khusus gula darah/kolesterol (keterangan tambahan masuk ke kolom `Catatan`), dan tanpa elemen di luar cakupan (Buku KIA, Vitamin A, Oralit/Zinc, Obat Cacing, draf offline, Z-Score, label status gizi/diagnosis, rujukan, atau cetak). Tanggal pemeriksaan divalidasi harus berada pada bulan berjalan WIB (`Asia/Jakarta`) dan tidak melebihi hari ini; `periode_bulan`/`periode_tahun` diturunkan dari `tanggal_periksa` di backend, serta tidak memakai fallback mode demo agar kegagalan koneksi/409 ditampilkan jujur kepada kader.
   - **Token vs Tata Letak:** Seluruh warna, ukuran teks (body `18px`, minimum `16px`), radius, shadow, dan target sentuh (`56px` / min `48px`) mengacu pada `doc/DESIGN-CareLog (1).md` §13.

3. **Struktur Folder Dokumentasi (`doc/` vs `docs/`)**
   - Sesuai konfirmasi pemilik proyek pada Fase 0, folder `doc/` digunakan sebagai folder dokumentasi proyek (menggantikan penamaan `docs/` pada panduan awal).

---

## 3. Asumsi Teknis (`[DI LUAR MATERI]`)

1. **Vitest untuk Unit & Component Testing**
   - Materi Modul 4 membahas Jest, namun karena frontend dibangun dengan Vite, digunakan **Vitest** (`[DI LUAR MATERI]`) bersama `@testing-library/react` dan `jsdom` karena kompatibel dengan API Jest dan terintegrasi langsung dengan konfigurasi Vite.
2. **Recharts untuk Grafik Tren**
   - Digunakan **Recharts** (`[DI LUAR MATERI]`) sebagai library grafik React yang ringan untuk menampilkan grafik garis 1 ukuran per grafik dan grafik capaian tahunan.
3. **Tailwind CSS v3**
   - Dipasang `tailwindcss@^3` (bersama `postcss` dan `autoprefixer`) agar format `tailwind.config.js` pada `DESIGN-CareLog (1).md` §13 dapat langsung digunakan sesuai materi Bab 4–5 tanpa migrasi sintaks ke Tailwind v4.
4. **Mekanisme Refresh Token, Logout, dan Tipe DATE PostgreSQL (Fase 1)**
   - `POST /api/auth/refresh` memverifikasi cookie `refreshToken` (bukan `accessToken`) agar pembaruan sesi tetap berjalan saat `accessToken` kedaluwarsa, sedangkan `POST /api/auth/logout` langsung menghapus kedua cookie agar pengguna tetap bisa keluar kapan saja.
   - `pg.types.setTypeParser(1082, (val) => val)` dipakai pada `server/src/db/pool.js` agar kolom `DATE` PostgreSQL tidak bergeser 1 hari akibat konversi UTC/WIB (`+07:00`).
   - Constraint `CHECK` SQL pada tabel `pemeriksaan` menjaga batas aman gabungan seluruh kategori, sedangkan batas rentang per kategori dan larangan kolom milik kategori lain (`null`) ditegakkan secara ketat di `server/src/utils/validasi.js`.

---

## 4. Asumsi Status Riset Pengguna (`RESEARCH-SUMMARY.md`)

1. Bukti kualitatif (`K01–K05`) dan data desk research kuantitatif (`D01–D05`) pada `doc/research/RESEARCH-SUMMARY.md` masih berstatus menunggu bukti primer/sekunder terverifikasi.
2. Persona ringkas *Bu Lilis (45), kader* yang berasal dari PRD masih bersifat persona sementara dan belum divalidasi melalui wawancara lapangan.
3. Draft user flow *Jadwal dan agenda Posyandu* (§20.5) pada `RESEARCH-SUMMARY.md` tidak diimplementasikan karena fitur jadwal/agenda dikeluarkan dari ruang lingkup MVP di `AGENTS.md` bagian B.
