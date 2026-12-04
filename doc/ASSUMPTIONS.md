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

2. **Penyelarasan `DESIGN-CareLog` vs Target Layar Desktop 1280 px**
   - Dokumen `DESIGN-CareLog (1).md` §5.1 semula merancang modul Kader secara *mobile-first* dengan *bottom navigation*, sedangkan `AGENTS.md` bagian B & E menetapkan layar utama adalah **desktop 1280 px** memakai pola desktop §5.2 (**sidebar tetap 260 px**, area konten krem `#F5EEDD`, lebar konten maks 1200 px) dengan urutan menu sidebar tetap: *Beranda, Cari Warga, Catat Pemeriksaan, Logbook Bulanan, Akun (+ Keluar)*.
   - Seluruh **design tokens** (warna, tipografi minimum 16 px / body 18 px, spasi, radius, shadow, ukuran target sentuh) tetap mengacu pada `DESIGN-CareLog (1).md` §13.
   - Jika terdapat pertentangan antara `DESIGN-CareLog (1).md` dan gambar di `doc/figma/`: **token mengikuti `DESIGN-CareLog`**, sedangkan **tata letak mengikuti `doc/figma/`**. Setiap temuan perbedaan spesifik akan ditambahkan ke dokumen ini pada fase implementasi UI (Fase 3–5).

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
