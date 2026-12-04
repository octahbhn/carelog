# PRODUCT REQUIREMENTS DOCUMENT (PRD)

## Sistem Informasi Posyandu Terpadu (CareLog)

**STATUS: DRAFT SEMENTARA (REVISI)**

| Atribut Dokumen | Keterangan |
|---|---|
| Nama Produk | CareLog (Sistem Informasi Posyandu Terpadu) |
| Versi Dokumen | v1.1 (Revisi dari v1.0, memuat hasil pengembangan fitur dan penyesuaian untuk pengguna orang tua/lansia) |
| Disusun oleh | Product / UX Designer |
| Untuk | Tim Pengembang (Full-Stack Engineer & UI/UX Designer) |
| Tanggal | 24 September 2026 |
| Dokumen Terkait | Catatan Lapangan Kebutuhan Fitur Posyandu |

### Ringkasan Perubahan dari v1.0

- Form pemeriksaan dibuat **dinamis per kelompok sasaran** (balita, ibu hamil, lansia), sebelumnya seragam.
- Singkatan ambigu **"LP/LK"** dipisah menjadi Lingkar Perut dan Lingkar Kepala.
- **KMS Digital** dinaikkan dari "rekomendasi" menjadi fitur utama.
- Ditambahkan modul **autentikasi sederhana**, **profil keluarga**, dan **mode offline**.
- Ditambahkan **prinsip desain untuk pengguna orang tua**, **kebutuhan non-fungsional**, **keamanan & privasi**, **prioritas fitur**, **metrik keberhasilan**, serta **asumsi dan hal yang perlu divalidasi**.

---

## 1. Ringkasan Produk (Overview)

Pencatatan kegiatan posyandu saat ini sebagian besar masih dilakukan secara konvensional menggunakan buku register fisik atau format digital yang terpisah-pisah, sehingga rentan terhadap kesalahan input, hilangnya riwayat metrik kesehatan, dan lambatnya pelaporan ke tingkat Puskesmas.

CareLog hadir sebagai sistem web terpusat yang menghubungkan tiga entitas utama: **Kader Posyandu**, **Masyarakat (Warga)**, dan **Puskesmas**. Sistem ini mengelola siklus operasional Posyandu mulai dari registrasi warga, pencatatan metrik pemeriksaan berkala, visualisasi riwayat kesehatan mandiri, hingga pelaporan otomatis dan analisis agregat di tingkat fasilitas kesehatan tingkat pertama.

Sebagian besar pengguna adalah **orang tua balita dan lansia** yang belum tentu terbiasa dengan aplikasi digital. Karena itu, kesederhanaan, keterbacaan, dan kemudahan pendampingan menjadi syarat utama desain, bukan sekadar pelengkap.

## 2. Tujuan & Sasaran (Goals)

1. Memusatkan seluruh pencatatan data kesehatan dan tumbuh kembang warga ke dalam satu repositori terintegrasi.
2. Mengurangi kesalahan penulisan angka metrik (antropometri/tensi) lewat mekanisme validasi dan konfirmasi yang sistematis dan kontekstual.
3. Memudahkan masyarakat, termasuk yang kurang familiar dengan teknologi, memantau tren kesehatan pribadi/keluarga secara mandiri.
4. Mempercepat rekapitulasi data bulanan dari kader posyandu ke puskesmas tanpa proses ketik ulang manual.
5. Menyediakan visualisasi data tren kesehatan untuk mempermudah pengambilan keputusan intervensi gizi di tingkat wilayah.
6. Menjamin sistem tetap dapat dipakai di lapangan dengan kondisi sinyal terbatas.

### Di Luar Cakupan (Out of Scope) v1.1

- Aplikasi native (Android/iOS); fokus pada web mobile / PWA.
- Fitur diagnosis atau saran medis otomatis; sistem hanya menampilkan status berdasarkan standar dan meneruskan rujukan.
- Integrasi langsung dengan sistem informasi pemerintah (dikaji setelah kebutuhan format laporan dikonfirmasi).

## 3. Pengguna & Peran (Users & Roles)

| Peran | Deskripsi | Kebutuhan Utama |
|---|---|---|
| **Kader (Admin Posyandu)** | Mengelola operasional hari-H, mendaftarkan warga, mencari data warga, mencatat metrik pemeriksaan, memantau logbook bulanan. | Input cepat, minim salah ketik, tetap berfungsi tanpa sinyal, dapat membantu warga yang tidak memiliki ponsel. |
| **Masyarakat (Warga)** | Orang tua balita, ibu hamil, dan lansia yang melihat profil metrik pribadi/keluarga, agenda posyandu, rujukan, dan edukasi. | Tampilan sederhana, bahasa mudah dipahami, tidak perlu mengingat password rumit. |
| **Puskesmas (Faskes Pembina)** | Mengawasi rekap seluruh posyandu di wilayah kerja, memantau grafik tren, dan mengekspor laporan resmi. | Data terpusat, filter multi-kolom, ekspor laporan, deteksi dini kasus berisiko. |

### Persona Ringkas

- **Bu Sari (34), ibu balita.** Memakai WhatsApp setiap hari, jarang mengunduh aplikasi baru. Ingin tahu apakah anaknya tumbuh normal tanpa harus memahami istilah teknis.
- **Mbah Harjo (68), lansia.** Ponsel sederhana, mata mulai rabun, biasa dibantu anak atau kader. Ingin tahu tensinya aman atau tidak.
- **Bu Lilis (45), kader.** Bekerja cepat di antrean, sinyal di balai warga sering lemah, tidak ingin mengetik ulang data.
- **Pak Andi, staf Puskesmas.** Bekerja di desktop, membutuhkan rekap dan laporan siap kirim ke dinkes.

> Persona di atas bersifat sementara dan harus divalidasi dengan hasil survei/wawancara lapangan.

## 4. Ruang Lingkup & Kebutuhan Fitur (Features & Requirements)

```
CareLog
├── 0. Fondasi Sistem
│   ├── 0.1 Autentikasi Sederhana (NIK + OTP WhatsApp / PIN)
│   ├── 0.2 Manajemen Peran & Hak Akses
│   └── 0.3 Persetujuan Data (Consent)
├── 1. Modul Masyarakat (Warga)
│   ├── 1.1 Profil Keluarga (Multi-Profil)
│   ├── 1.2 Beranda Ringkasan Kesehatan
│   ├── 1.3 Profil & Riwayat Metrik Kesehatan
│   ├── 1.4 Kartu Menuju Sehat (KMS) Digital
│   ├── 1.5 Agenda Jadwal & Pengingat
│   ├── 1.6 Edukasi & Rekomendasi Rujukan
│   └── 1.7 Aksesibilitas
├── 2. Modul Kader (Admin Operasional)
│   ├── 2.1 Dashboard Operasional Posyandu
│   ├── 2.2 Pencarian & Manajemen Profil Warga (NIK / Nama)
│   ├── 2.3 Registrasi Warga Baru
│   ├── 2.4 Form Input Pemeriksaan Dinamis
│   ├── 2.5 Validasi Cerdas & Konfirmasi Data
│   ├── 2.6 Antrean & Status Hari-H
│   ├── 2.7 Logbook Bulanan & Grafik Tren Tahunan
│   ├── 2.8 Mode Offline & Sinkronisasi
│   └── 2.9 Daftar Warga Belum Hadir
└── 3. Modul Puskesmas (Monitoring & Analisis)
    ├── 3.1 Rekapitulasi Data Terpusat
    ├── 3.2 Visualisasi Grafik & Tren Bulanan
    ├── 3.3 Ekspor Data Laporan (Excel/CSV/PDF)
    └── 3.4 Peta Risiko & Notifikasi Kasus Prioritas
```

**Keterangan prioritas:** **M** = Wajib (MVP), **S** = Sebaiknya ada, **C** = Bisa menyusul.

### 4.0 Fondasi Sistem

| ID | Kebutuhan | Prioritas |
|---|---|---|
| FR-0.1 | Login warga menggunakan NIK + kode OTP via WhatsApp, atau PIN 6 digit yang dibuat sendiri. Tidak wajib email dan password. | M |
| FR-0.2 | Akses berbasis peran (RBAC): warga hanya melihat data keluarganya, kader hanya melihat posyandu-nya, Puskesmas melihat wilayah binaannya. | M |
| FR-0.3 | Persetujuan penggunaan data pribadi ditampilkan dengan bahasa sederhana saat pendaftaran awal. | M |
| FR-0.4 | Kader dapat membuka profil warga yang tidak memiliki ponsel (akses terdelegasi) selama proses pemeriksaan. | S |

### 4.1 Modul Masyarakat (Warga)

| ID | Kebutuhan | Prioritas |
|---|---|---|
| FR-1.1 | **Profil keluarga:** satu akun dapat mengelola beberapa anggota (ibu, anak, kakek/nenek). Pemilihan profil berbentuk kartu besar dengan nama dan foto/avatar. | S |
| FR-1.2 | **Beranda ringkasan:** menampilkan ringkasan hasil terbaru dalam kalimat sederhana (contoh: "Berat badan naik 400 gram dibanding bulan lalu"), status warna, dan jadwal terdekat. | M |
| FR-1.3 | **Profil & riwayat metrik:** menampilkan identitas (Nama, NIK tersamar, Alamat) dan hasil pemeriksaan terakhir sesuai kelompok sasaran (lihat Tabel Metrik pada 4.2), beserta riwayat sebelumnya. | M |
| FR-1.4 | **KMS Digital:** kurva pertumbuhan balita (BB/U, TB/U, LK/U) berbasis standar baku yang berlaku, dilengkapi penjelasan kalimat di bawah grafik (contoh: "Titik anak Anda berada di area hijau: pertumbuhan sesuai umur"). | M |
| FR-1.5 | **Agenda jadwal:** agenda posyandu berkala, penyuluhan/sosialisasi, dan imunisasi berdasarkan kelompok usia. Dapat dibagikan ke WhatsApp atau ditambahkan ke kalender. | M |
| FR-1.6 | **Pengingat jadwal:** notifikasi di dalam web (banner dan pusat notifikasi) yang menampilkan pengingat posyandu/imunisasi pada H-3 dan H-1 saat warga membuka CareLog. | S |
| FR-1.7 | **Rujukan:** tiket/pemberitahuan rujukan digital yang memuat alasan rujukan dalam bahasa sederhana, alamat Puskesmas, tombol "Buka peta", tombol telepon, dan daftar hal yang perlu dibawa. | M |
| FR-1.8 | **Edukasi:** artikel gizi/kesehatan singkat dengan gambar, per kelompok sasaran. | S |
| FR-1.9 | **Baca dengan suara (text-to-speech)** untuk artikel dan ringkasan hasil pemeriksaan. | C |
| FR-1.10 | **Pengaturan tampilan:** pilihan ukuran teks (A / A+ / A++) yang mudah dijangkau, dan opsi mode kontras tinggi. | M |
| FR-1.11 | Opsi bahasa daerah untuk teks antarmuka dan edukasi. | C |
| FR-1.12 | Khusus lansia: grafik tensi sederhana dan pengingat kontrol rutin; pengingat minum obat sebagai opsi. Semua pengingat ditampilkan sebagai notifikasi di dalam web. | C |

### 4.2 Modul Kader (Admin Operasional)

| ID | Kebutuhan | Prioritas |
|---|---|---|
| FR-2.1 | **Dashboard operasional:** ringkasan kehadiran warga dan capaian target posyandu pada bulan berjalan. | M |
| FR-2.2 | **Pencarian:** pencarian instan berdasarkan NIK atau Nama, dengan filter kategori (bayi/balita, ibu hamil, lansia). | M |
| FR-2.3 | **Registrasi warga baru:** formulir identitas untuk warga pindahan atau kelahiran baru, dengan pengecekan duplikasi NIK. | M |
| FR-2.4 | **Form pemeriksaan dinamis:** kolom yang muncul menyesuaikan kelompok sasaran (lihat tabel di bawah). Umur dihitung otomatis dari tanggal lahir. | M |
| FR-2.5 | **Input angka:** memicu numpad/decimal keyboard; disediakan juga tombol +/- besar untuk penyesuaian cepat. | M |
| FR-2.6 | **Validasi cerdas:** selain batas rentang wajar, sistem membandingkan dengan pemeriksaan sebelumnya (contoh: "BB turun 4 kg dari bulan lalu, apakah sudah benar?"). | M |
| FR-2.7 | **Pop-up konfirmasi:** menampilkan ringkasan data penting secara kontras sebelum simpan permanen. Nilai di luar batas wajar ditandai jelas. | M |
| FR-2.8 | **Perhitungan otomatis** status gizi/kategori hasil dan penentuan status warna berdasarkan standar yang berlaku. | M |
| FR-2.9 | **Antrean & status hari-H:** nomor antrean dan penanda "sudah ditimbang / belum"; alur input mengikuti sistem 5 meja posyandu. | S |
| FR-2.10 | **Simpan draft otomatis**, serta edit data dalam batas waktu tertentu setelah disimpan, dengan riwayat perubahan (audit log). | M |
| FR-2.11 | **Mode offline:** input tetap dapat dilakukan tanpa sinyal dan otomatis tersinkron saat koneksi tersedia; status sinkronisasi terlihat jelas. | S |
| FR-2.12 | **Daftar warga belum hadir** pada bulan berjalan untuk keperluan kunjungan rumah/pengingat. | S |
| FR-2.13 | **Logbook bulanan & grafik tahunan:** rekap bulanan serta grafik capaian pengukuran selama satu tahun kalender di tingkat posyandu. | M |

**Tabel Metrik Pemeriksaan per Kelompok Sasaran** *(daftar final dikonfirmasi bersama Puskesmas/kader)*

| Kelompok | Metrik yang dicatat |
|---|---|
| Bayi/Balita | Berat Badan (BB), Tinggi/Panjang Badan (TB/PB), Lingkar Kepala (LK), Lingkar Lengan (LL), status imunisasi, pemberian vitamin |
| Ibu Hamil | BB, Tekanan Darah (Tensi), Lingkar Lengan Atas (LILA), tinggi fundus, usia kehamilan |
| Lansia | BB, Tensi, Lingkar Perut (LP); opsional: gula darah, kolesterol, asam urat |

### 4.3 Modul Puskesmas (Supervisi & Manajerial)

| ID | Kebutuhan | Prioritas |
|---|---|---|
| FR-3.1 | **Rekap data keseluruhan:** panel terpadu seluruh posyandu di wilayah kerja, dengan filter multi-kolom (posyandu, bulan, kelompok sasaran). | M |
| FR-3.2 | **Grafik tren bulanan:** pertumbuhan, prevalensi risiko gizi kurang/stunting, dan capaian imunisasi per bulan, serta perbandingan antar posyandu. | M |
| FR-3.3 | **Ekspor data:** unduh rekap ke `.xlsx`, `.csv`, atau template laporan resmi format PDF untuk kebutuhan administrasi dinkes. | M |
| FR-3.4 | **Notifikasi kasus prioritas:** peringatan otomatis untuk balita/ibu hamil/lansia berstatus rujukan agar tindak lanjut tidak menunggu rekap bulanan. | C |
| FR-3.5 | **Peta sebaran risiko** per wilayah/posyandu. | C |
| FR-3.6 | Penyesuaian format laporan dengan format yang benar-benar dipakai Puskesmas dan dinkes (perlu konfirmasi langsung). | S |

## 5. Rekomendasi Desain & Pengalaman Pengguna (UI/UX)

### 5.1 Pendekatan Layout Berjenjang

- **Modul Warga & Kader:** *mobile-first*, dioptimalkan untuk layar ponsel.
- **Modul Puskesmas:** *desktop-first*, berfokus pada kepadatan data tabel, filter multi-kolom, dan visualisasi grafik lebar.

### 5.2 Prinsip Desain untuk Pengguna Orang Tua

| Aspek | Ketentuan |
|---|---|
| Ukuran teks | Teks isi minimal 16-18 px; judul lebih besar; tersedia pengaturan ukuran teks. |
| Kontras | Rasio kontras teks minimal 4,5:1; tersedia mode kontras tinggi. |
| Target sentuh | Modul Warga minimal **56 x 56 px**; modul Kader minimal **48 x 48 px** dengan jarak antar tombol yang lega. |
| Struktur layar | Satu layar, satu tugas utama. Form panjang dipecah menjadi langkah bertahap dengan indikator ("Langkah 2 dari 4"). |
| Navigasi | Bottom navigation maksimal 4 item, selalu ikon + teks label. Tombol Kembali selalu terlihat. |
| Bahasa | Bahasa sehari-hari, hindari istilah teknis (contoh: "BB/U" menjadi "Berat badan sesuai umur"). |
| Status warna | Hijau/kuning/merah selalu disertai **ikon dan kalimat** ("Normal", "Perlu dipantau", "Segera ke Puskesmas"), tidak bergantung pada warna semata. |
| Toleransi kesalahan | Konfirmasi sebelum aksi penting, data tidak hilang saat tidak sengaja keluar halaman, pesan galat dalam bahasa yang ramah dan menunjukkan solusi. |
| Kecepatan | Halaman ringan agar tetap nyaman di ponsel dengan spesifikasi rendah dan jaringan lambat. |

### 5.3 Pola Alur Form Input (Kader)

1. Cari warga dengan mengetik NIK atau nama.
2. Sistem menampilkan form sesuai kelompok sasaran dengan umur terhitung otomatis.
3. Input numerik memicu numpad/decimal keyboard, tersedia tombol +/- besar.
4. Validasi cerdas membandingkan dengan riwayat sebelumnya.
5. Pop-up konfirmasi menampilkan ringkasan data penting secara kontras sebelum tombol simpan permanen aktif.
6. Data tersimpan (atau masuk antrean sinkronisasi jika offline) dan status ditampilkan jelas.

### 5.4 Aksesibilitas Informasi (Warga)

- Metrik tidak hanya berupa angka mentah, tetapi disertai indikator visual dan **kalimat penjelas** yang mudah dipahami.
- Grafik KMS dilengkapi penjelasan naratif dan legenda yang sederhana.
- Rujukan disajikan sebagai **langkah tindakan** (apa yang terjadi, ke mana pergi, apa yang dibawa), bukan hanya pemberitahuan status.

## 6. Kebutuhan Non-Fungsional

| Kategori | Kebutuhan |
|---|---|
| Performa | Halaman utama warga termuat cepat pada jaringan seluler biasa; aset gambar dioptimalkan. |
| Ketersediaan di lapangan | Modul Kader berbasis PWA dengan mode offline dan sinkronisasi otomatis. |
| Kompatibilitas | Berjalan baik di peramban ponsel umum, termasuk perangkat dengan spesifikasi rendah. |
| Keamanan | Enkripsi saat transmisi (HTTPS), penyimpanan kredensial yang aman, pembatasan percobaan login/OTP. |
| Auditabilitas | Setiap perubahan data pemeriksaan tercatat (siapa, kapan, sebelum/sesudah). |
| Aksesibilitas | Mengacu pada pedoman aksesibilitas web (WCAG) tingkat AA sebagai target. |

## 7. Keamanan & Privasi Data

Data kesehatan termasuk data pribadi yang sensitif, sehingga:

- Persetujuan (*consent*) diminta di awal dengan bahasa yang mudah dipahami.
- Akses data mengikuti peran dan wilayah; kader hanya mengakses posyandu-nya sendiri.
- NIK disamarkan pada tampilan umum (contoh: menampilkan sebagian digit saja).
- Akses dan perubahan data dicatat dalam log.
- Kebijakan penyimpanan dan penghapusan data perlu disusun bersama pihak Puskesmas dengan memperhatikan regulasi pelindungan data pribadi yang berlaku.

## 8. Prioritas Rilis

| Fase | Cakupan |
|---|---|
| **MVP (Wajib)** | Login NIK + OTP/PIN, RBAC & consent, form pemeriksaan dinamis, validasi cerdas + pop-up konfirmasi, profil & riwayat dengan status warna + ikon + teks, KMS digital, agenda jadwal, rujukan, pengaturan ukuran teks, dashboard & logbook kader, rekap, grafik, dan ekspor Puskesmas |
| **Rilis Lanjutan (Sebaiknya ada)** | Multi-profil keluarga, pengingat notifikasi web, mode offline/PWA, antrean hari-H, daftar belum hadir, akses terdelegasi kader, penyesuaian format laporan |
| **Pengembangan Berikutnya (Bisa menyusul)** | Baca dengan suara, bahasa daerah, pengingat obat lansia, notifikasi kasus prioritas, peta risiko |

## 9. Metrik Keberhasilan (Usulan)

| Metrik | Indikator |
|---|---|
| Adopsi warga | Persentase warga terdaftar yang membuka profil minimal sekali per bulan |
| Kemudahan pakai | Persentase pengguna uji (lansia/orang tua) yang berhasil menyelesaikan tugas utama tanpa bantuan (contoh: melihat hasil timbang terakhir) |
| Akurasi data | Penurunan jumlah koreksi data setelah penyimpanan |
| Efisiensi kader | Waktu rata-rata input per warga dibanding pencatatan manual |
| Efisiensi pelaporan | Waktu penyusunan rekap bulanan di Puskesmas dibanding sebelumnya |

> Target angka ditetapkan setelah data dasar (*baseline*) dari lapangan tersedia.

## 10. Asumsi, Risiko & Hal yang Perlu Divalidasi

**Asumsi**

- Sebagian besar warga memiliki akses ke ponsel dan WhatsApp, milik sendiri atau anggota keluarga.
- Kader bersedia dan mampu dilatih menggunakan sistem.

**Risiko**

| Risiko | Mitigasi |
|---|---|
| Warga tidak memiliki ponsel atau tidak bisa mengoperasikan | Akses terdelegasi oleh kader, tampilan sederhana |
| Sinyal lemah di lokasi posyandu | Mode offline dan sinkronisasi |
| Lupa kredensial | Login OTP WhatsApp atau PIN, bukan password rumit |
| Salah input angka | Validasi cerdas, pop-up konfirmasi, audit log |
| Kekhawatiran privasi | Consent jelas, RBAC, penyamaran NIK |

**Hal yang perlu divalidasi sebelum desain final**

1. Persentase warga target yang memiliki smartphone dan WhatsApp, serta kualitas sinyal di lokasi posyandu.
2. Daftar metrik pemeriksaan final per kelompok sasaran dan ambang batas status warna (hijau/kuning/merah) menurut standar yang berlaku, dikonfirmasi bersama Puskesmas.
3. Format laporan resmi yang dipakai Puskesmas dan dinkes.
4. Kebiasaan kader dalam alur 5 meja agar alur aplikasi sesuai praktik lapangan.
5. Uji kegunaan prototipe dengan minimal 5 pengguna lansia atau orang tua yang sesungguhnya.

## 11. Langkah Selanjutnya

1. Validasi PRD dengan kader dan pihak Puskesmas.
2. Susun *user flow* dan *wireframe* low-fidelity untuk layar utama: beranda warga, form input kader, dan halaman KMS.
3. Tetapkan *design tokens* (ukuran font, palet warna berkontras aman, spasi, ukuran tombol).
4. Buat prototipe interaktif dan lakukan uji kegunaan dengan pengguna sasaran.
5. Finalisasi PRD v1.2 berdasarkan hasil pengujian.

## Lampiran: Glosarium Singkat

| Istilah | Arti |
|---|---|
| KMS | Kartu Menuju Sehat, kurva pemantauan pertumbuhan anak |
| BB/U, TB/U, LK/U | Berat badan, tinggi badan, dan lingkar kepala menurut umur |
| LILA | Lingkar Lengan Atas |
| PWA | Progressive Web App, situs web yang dapat dipasang dan berjalan offline |
| OTP | One-Time Password, kode sekali pakai |
| RBAC | Role-Based Access Control, pembatasan akses berdasarkan peran |
