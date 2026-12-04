# DESIGN.md — CareLog (Sistem Informasi Posyandu Terpadu)

Design system untuk web CareLog dengan **pengguna utama orang tua** (usia lanjut atau kurang familiar dengan teknologi). Pola visual diambil dari referensi (header berwarna + sheet melengkung, kartu putih, bottom navigation, chip status), lalu **disederhanakan dan diperbesar** agar mudah dibaca dan disentuh.

- **Warga & Kader:** mobile-first (360–412 px)
- **Puskesmas:** desktop-first (≥ 1024 px)
- **Palet:** putih `#FFFFFF` (main) + `#16587B`, `#84B3CE`, `#F5EEDD` (secondary)

---

## 1. Prinsip Desain

1. **Besar dan jelas** — teks, tombol, dan ikon lebih besar dari standar aplikasi biasa.
2. **Satu layar, satu tujuan** — tidak ada layar penuh informasi; form dibagi per langkah.
3. **Semua bisa dibaca, tidak ada yang tersembunyi** — hindari menu hamburger, gestur swipe, dan aksi yang muncul saat hover atau tekan lama.
4. **Ikon selalu disertai teks** — ikon saja tidak cukup dipahami pengguna lansia.
5. **Bahasa sehari-hari** — "Simpan", "Kembali", "Jadwal Posyandu", bukan "Submit", "Dashboard", "Log".
6. **Aman dari salah tekan** — konfirmasi sebelum data penting tersimpan atau terhapus, dan selalu ada jalan kembali.
7. **Tenang** — sedikit warna, tanpa animasi berlebihan, tanpa elemen gamifikasi (poin, level, badge) dari referensi.

---

## 2. Color Palette

### 2.1 Warna Inti

| Peran | HEX | Penggunaan |
|---|---|---|
| **Main** — White | `#FFFFFF` | Kartu, input, permukaan utama, teks di atas biru |
| **Secondary 1** — Deep Blue | `#16587B` | App bar, tombol utama, sidebar Puskesmas, tab/ikon aktif, judul |
| **Secondary 2** — Sky Blue | `#84B3CE` | Garis, ikon dekoratif, border, grafik, ilustrasi |
| **Secondary 3** — Cream | `#F5EEDD` | Latar halaman, latar bagian yang perlu dibedakan |

### 2.2 Warna Turunan

| Token | HEX | Penggunaan |
|---|---|---|
| `primary-dark` | `#0E3D57` | Tombol saat ditekan, teks di atas `#84B3CE` |
| `primary-tint` | `#E3EEF5` | Latar kotak info, chip, ikon dalam kotak |
| `cream-dark` | `#E8DFC8` | Border input, divider di atas krem |
| `text-primary` | `#12303F` | Teks utama (kontras tinggi) |
| `text-secondary` | `#4A6676` | Teks pendukung (dibuat lebih pekat dari versi umum agar tetap terbaca) |
| `text-disabled` | `#8FA3AF` | Tombol/isian nonaktif |

### 2.3 Warna Semantik (di luar palet, fungsional)

| Status | Teks | Latar | Contoh di CareLog |
|---|---|---|---|
| Baik / Sukses | `#1F7A47` | `#E4F3EA` | Berat badan sesuai, data tersimpan |
| Perhatian | `#9A6200` | `#FCF1D6` | Perlu dipantau, jadwal besok |
| Segera / Bahaya | `#B93030` | `#FBE7E7` | Perlu rujukan, data belum lengkap |
| Info | `#16587B` | `#E3EEF5` | Pengumuman, petunjuk |

> Nilai semantik di atas sengaja lebih gelap dari umumnya supaya lolos kontras pada teks berukuran 16–18 px.
> **Status tidak boleh hanya berupa warna.** Selalu sertakan ikon dan kata (mis. ✔ "Sesuai", ⚠ "Perlu dipantau").

### 2.4 Kontras

| Kombinasi | Rasio (perkiraan) | Keterangan |
|---|---|---|
| Putih di atas `#16587B` | ± 7.7 : 1 | Lolos AAA untuk semua ukuran teks |
| `#16587B` di atas `#F5EEDD` | ± 6.7 : 1 | Lolos AA, dan AAA untuk teks besar |
| `#12303F` di atas putih/krem | > 12 : 1 | Teks body |
| `#84B3CE` di atas putih | ± 2.2 : 1 | **Dilarang untuk teks & ikon penting** |

---

## 3. Typography

- **Font:** Poppins (alternatif yang sangat mudah dibaca: Atkinson Hyperlegible atau Nunito). Fallback: `system-ui, sans-serif`.
- **Ukuran dasar 18 px** (bukan 14 px seperti aplikasi umum), line-height 1.6.
- Jangan pakai bobot di bawah 400. Huruf miring dan seluruh huruf kapital pada kalimat panjang dihindari.

| Token | Ukuran / Line-height | Bobot | Penggunaan |
|---|---|---|---|
| `display` | 36 / 44 | 700 | Angka penting (berat badan, tekanan darah) |
| `h1` | 28 / 36 | 700 | Judul halaman |
| `h2` | 22 / 30 | 600 | Judul bagian, judul kartu |
| `h3` | 20 / 28 | 600 | Nama anak/warga, judul item |
| `body` | 18 / 28 | 400 | Teks utama |
| `body-strong` | 18 / 28 | 600 | Label input, teks tombol |
| `caption` | 16 / 24 | 400 | Keterangan, tanggal (**minimum 16 px**) |

Aturan tambahan:
- Mendukung pembesaran teks sistem hingga **200 %** tanpa tata letak rusak (gunakan `rem`, bukan `px` tetap).
- Panjang baris maksimal ± 60 karakter di desktop.
- Paragraf pendek (maksimal 3 baris) dan satu ide per paragraf.

---

## 4. Spacing, Radius, Elevation

**Spacing (skala 4 px, lebih longgar dari referensi):** `4 · 8 · 12 · 16 · 24 · 32 · 48`
- Padding horizontal halaman mobile: **20 px**
- Jarak antar kartu: **16 px**
- Padding dalam kartu: **20 px**
- Jarak antar elemen yang bisa ditekan: **minimal 12 px** (mencegah salah tekan)

**Radius:** `sm 8` (chip) · `md 12` (input, tombol) · `lg 16` (kartu) · `xl 24` (sheet di bawah header) · `full` (avatar).

**Elevation:**
- Level 1 (kartu): `0 2px 8px rgba(22,88,123,0.10)`
- Level 2 (dialog, dropdown): `0 8px 24px rgba(22,88,123,0.18)`

Kartu putih di atas krem wajib punya shadow **dan** border 1 px `#E8DFC8` agar batasnya jelas bagi mata yang mulai kurang tajam.

---

## 5. Layout

### 5.1 Mobile (Warga & Kader)

```
┌───────────────────────────┐
│ App bar #16587B (64 px)   │  ← Tombol "‹ Kembali" + judul
├───────────────────────────┤
│ ╭───────────────────────╮ │  ← Sheet krem #F5EEDD, radius atas 24
│ │  Kartu putih          │ │
│ │  Kartu putih          │ │
│ ╰───────────────────────╯ │
│ Bottom nav 4 tab + tombol │  ← tinggi 72 px, ikon + label 16 px
│ bulat di tengah           │    (lihat 5.3)
└───────────────────────────┘
```

- Tinggi app bar **64 px**; tombol kembali berupa **ikon + kata "Kembali"** di kiri.
- Bottom navigation mengikuti referensi: **4 tab + tombol bulat besar di tengah** (detail di 5.3).
- **Tidak ada side drawer** seperti di referensi. Menu penting tampil di Beranda sebagai ubin besar dan di bottom nav.

### 5.2 Desktop (Kader & Puskesmas)

> **Catatan Revisi:** Desktop memakai header navigasi atas sesuai Figma; sidebar tidak dipakai.

```
┌───────────────────────────────────────────────────────────┐
│ HeaderNav sticky (64 px, #FFFFFF, border bawah #E8DFC8)   │
│ Logo CareLog │ Tab 1–4 │ A A+ A++ │ Kontras │ Kader │ Out │
├───────────────────────────────────────────────────────────┤
│ Konten utama (latar krem #F5EEDD, maks 1200 px, px 32 px) │
│ Kartu ringkasan │ Tabel                                   │
├───────────────────────────────────────────────────────────┤
│ Footer ringkas + Panduan Bantuan Kader                    │
└───────────────────────────────────────────────────────────┘
```

- Header navigasi atas bersifat sticky dengan tinggi minimal 48 px untuk tiap tombol tab.
- Konten maksimal 1200 px, padding horizontal 32 px, kartu ringkasan 3 kolom di atas, tabel di bawah.

### 5.3 Bottom Navigation (Mobile: Warga & Kader)

Mengikuti pola di gambar referensi: bar putih di dasar layar berisi **4 tab (2 di kiri, 2 di kanan)** dan **satu tombol bulat besar di tengah yang menonjol ke atas bar**. Tiap tab berisi ikon di atas dan label di bawah.

```
                    ╭────────╮
                    │   ＋   │   ← tombol tengah 64 px, menonjol ± 24 px
┌───────────────────┴────────┴───────────────────┐
│  [ikon]   [ikon]             [ikon]   [ikon]   │
│  Beranda  Riwayat   Jadwal   Data     Profil   │
│                      ↑       Saya              │
└─────────────────────┼──────────────────────────┘
   tab 1     tab 2   label    tab 3    tab 4
                     tombol
                     tengah
```

**Bar**

| Properti | Nilai |
|---|---|
| Latar | Putih `#FFFFFF` |
| Tinggi | 72 px + `safe-area-inset-bottom` |
| Border atas | 1 px `#E8DFC8` |
| Shadow | `0 -2px 8px rgba(22,88,123,0.10)` |
| Posisi | Menempel di dasar layar (fixed) |
| Ruang konten | Padding bawah halaman ≥ 104 px agar konten terakhir tidak tertutup |
| Pembagian lebar | 4 tab sama lebar; ruang kosong di tengah ± 80 px untuk tombol bulat |

**Tab**

| Keadaan | Ikon (28 px) | Label (16 px) | Tambahan |
|---|---|---|---|
| Nonaktif | `#4A6676` | `#4A6676`, bobot 500 | — |
| Aktif | `#16587B` | `#16587B`, bobot 600 | Latar pill `#E3EEF5` (radius 12) di belakang ikon dan label, garis 4 px `#16587B` di tepi atas tab |
| Ditekan | — | — | Latar `#E3EEF5` |

- Ikon **di atas**, label **di bawah**, rata tengah; label maksimal 2 baris dan **tidak boleh dihilangkan atau disingkat**.
- Seluruh area tab bisa ditekan (minimal 72 × 56 px), bukan hanya ikonnya.
- Menekan tab yang sedang aktif membawa pengguna kembali ke bagian atas halaman itu.

**Tombol Tengah (bulat)**

| Properti | Nilai |
|---|---|
| Ukuran | Lingkaran 64 px |
| Latar / ikon | `#16587B` / putih 32 px |
| Border | 4 px putih (cincin pemisah dari bar, seperti di referensi) |
| Posisi | Tepat di tengah bar, menonjol ± 24 px di atas tepi atas bar |
| Shadow | Elevation level 2 |
| Ditekan | Latar `#0E3D57` |
| Label | Teks 16 px semibold `#16587B` di dalam bar, tepat di bawah tombol, sejajar dengan label tab lain |

**Isi tab per modul**

| Posisi | Warga | Kader |
|---|---|---|
| Tab 1 | Beranda | Beranda |
| Tab 2 | Riwayat | Warga |
| **Tombol tengah** | **Jadwal** | **Periksa** |
| Tab 3 | Data Saya | Jadwal |
| Tab 4 | Profil | Profil |

- Tombol tengah adalah **aksi yang paling sering dipakai** pada modul itu. Di referensi fungsinya membuka kamera, tetapi di CareLog tidak ada pemindaian QR, jadi fungsinya diganti.
- Notifikasi **tidak** masuk bottom nav; aksesnya lewat ikon lonceng + teks "Notifikasi" di app bar.
- Puskesmas (desktop) memakai sidebar (5.2), tanpa bottom nav.

**Aturan tambahan**
- Urutan dan posisi tab **tidak pernah berubah** antar halaman.
- Bottom nav tampil di semua halaman utama, tetapi **disembunyikan pada form bertahap** (stepper) agar pengguna fokus; diganti tombol "Kembali" dan "Lanjut".
- Sembunyikan juga saat keyboard layar terbuka.
- Tidak ada perpindahan tab dengan swipe.
- Jangan memakai badge angka merah pada tab; jumlah notifikasi cukup di ikon lonceng app bar.

**Perbedaan dari gambar referensi (demi kemudahan bagi orang tua)**

| Referensi | CareLog | Alasan |
|---|---|---|
| Label kecil (± 10 px) | Label 16 px | Terbaca lebih jelas |
| Tab nonaktif abu muda | `#4A6676` | Kontras lebih tinggi |
| Aktif hanya berubah warna | Warna + pill latar + garis atas | Status aktif lebih mudah dikenali |
| Tombol tengah tanpa label | Ada label di bawahnya | Ikon saja tidak cukup dipahami |
| Tombol tengah 56 px | 64 px | Target sentuh lebih besar |

---

## 6. Komponen

### 6.1 Tombol
| Varian | Latar | Teks | Border |
|---|---|---|---|
| **Primary** | `#16587B` | Putih, 18 px semibold | — |
| **Secondary** | `#E3EEF5` | `#16587B` | — |
| **Outline** | Putih | `#16587B` | 2 px `#16587B` |
| **Danger** | `#B93030` | Putih | — |
| **Disabled** | `#E8DFC8` | `#8FA3AF` | — |

- Tinggi **56 px** (minimal 48 px di tabel desktop), radius 12, **lebar penuh** untuk aksi utama di mobile.
- Selalu **kata kerja jelas**: "Simpan Data", "Lihat Jadwal", "Cari Warga". Tidak memakai tombol berupa ikon saja.
- Maksimal **satu tombol Primary** per layar. Tombol batal/kembali memakai Outline.
- Pressed: `#0E3D57`. Fokus keyboard: outline 3 px `#84B3CE` + offset 2 px.

### 6.2 Ubin Menu (Beranda)
- Grid 2 kolom, tiap ubin: kartu putih tinggi ≥ 120 px, ikon 40 px dalam kotak `#E3EEF5`, teks `h3` di bawah ikon.
- Contoh ubin: **Jadwal Posyandu · Data Saya/Anak · Riwayat Pemeriksaan · Notifikasi**.
- Ubin ditulis dengan kata sederhana, maksimal 2 kata.

### 6.3 Kartu
- Putih, radius 16, padding 20, border 1 px `#E8DFC8`, elevation 1.
- **Kartu info utama** di Beranda (contoh: "Posyandu berikutnya: Sabtu, 4 Oktober, 08.00") memakai latar `#E3EEF5` dengan ikon kalender besar.
- Satu kartu = satu topik. Jangan menumpuk lebih dari 3 informasi dalam satu kartu.

### 6.4 Input Form
- Label **di atas** input (bukan placeholder), 18 px semibold.
- Tinggi 56 px, border 2 px `#E8DFC8`, radius 12, teks 18 px.
- Fokus: border `#16587B`. Error: border `#B93030` + ikon + pesan di bawah.
- **Teks bantuan** singkat di bawah label bila perlu ("Contoh: 3578xxxxxxxxxxxx, 16 angka").
- Tipe input sesuai isi: `inputmode="numeric"` untuk NIK dan angka pemeriksaan, sehingga keypad angka muncul.
- Angka pemeriksaan (berat, tinggi, tensi) diberi **satuan tetap** di kanan field (kg, cm, mmHg).
- **Tanggal:** gunakan date picker bawaan yang besar atau tiga pilihan terpisah (tanggal, bulan, tahun); jangan mengetik manual dengan format rumit.
- Jangan pakai captcha bergambar, slider, atau input yang harus digeser.

### 6.5 Form Bertahap (Stepper)
- Satu pertanyaan atau satu kelompok kecil per layar.
- Indikator di atas: **"Langkah 2 dari 4"** (teks, bukan hanya titik).
- Tombol bawah: "Kembali" (Outline) dan "Lanjut" (Primary).
- Layar terakhir berupa **ringkasan** data, lalu tombol "Simpan Data".

### 6.6 Chip Status
- Pill dengan **ikon + teks** (mis. ✔ Sesuai, ⚠ Perlu dipantau, ● Belum diukur), tinggi 36 px, teks 16 px.
- Warna sesuai bagian 2.3.

### 6.7 Notifikasi (in-web)
- Ikon lonceng di app bar disertai teks **"Notifikasi"** dan angka jumlah belum dibaca.
- Item notifikasi: kartu putih, judul tebal, isi 1–2 baris, tanggal di bawah; belum dibaca diberi garis kiri 4 px `#16587B`.
- **Banner pengingat** di atas Beranda untuk jadwal terdekat (latar `#E3EEF5`, ikon lonceng, tombol "Lihat"). Banner tidak hilang otomatis; pengguna menutupnya sendiri.

### 6.8 Dialog & Konfirmasi
- Judul jelas + kalimat pendek + dua tombol besar bertumpuk (Primary di atas, Outline di bawah).
- Contoh: "Simpan data pemeriksaan Budi?" → **Simpan** / **Periksa Lagi**.
- Aksi menghapus memakai tombol Danger dan menyebut nama data yang dihapus.

### 6.9 Pesan Sukses, Error, dan Kosong
- **Sukses:** kartu hijau di atas layar dengan ikon ✔ dan teks jelas ("Data berhasil disimpan"). Tidak hilang terlalu cepat (minimal 6 detik atau ditutup manual).
- **Error:** jelaskan **apa yang salah dan cara memperbaikinya** ("NIK harus 16 angka. Anda baru mengisi 14 angka.").
- **Kosong:** ilustrasi sederhana + kalimat ramah + satu tombol ("Belum ada riwayat. Data akan muncul setelah pemeriksaan pertama.").
- Tidak ada timeout sesi yang menghapus isian tanpa peringatan; simpan draf isian secara otomatis.

### 6.10 Grafik Pertumbuhan / Tren
- Grafik garis sederhana dengan **satu ukuran** per grafik (mis. berat badan), garis tebal 3 px `#16587B`, titik besar, zona latar lembut (`#E4F3EA`, `#FCF1D6`, `#FBE7E7`).
- Di bawah grafik, **kesimpulan dalam kalimat**: "Berat badan Budi sesuai untuk usianya."
- Label sumbu 16 px, tanpa legenda yang rumit; tersedia **tabel alternatif**.

### 6.11 Pencarian (Kader)
- Field pencarian besar di atas, placeholder "Ketik NIK atau nama warga", tombol **"Cari"** yang jelas di sampingnya/bawahnya.
- Hasil berupa **kartu** (nama, NIK sebagian, alamat/RT), bukan tabel kecil; kartu bisa ditekan seluruhnya.
- Pesan jelas bila tidak ditemukan dan tombol "Tambah Warga Baru".

### 6.12 Tabel (Puskesmas, Desktop)
- Baris tinggi ≥ 56 px, teks 16–18 px, header tabel `#16587B` dengan teks putih.
- Zebra ringan `#FBF8F0` dan `#FFFFFF`; hover menaikkan latar ke `#E3EEF5`.
- Filter di atas tabel dengan label jelas ("Posyandu", "Bulan", "Kelompok"); tombol **"Unduh Laporan"** menonjol di kanan atas.
- Paginasi dengan tombol besar dan teks "Halaman 2 dari 10".

### 6.13 Login
- Logo + nama aplikasi di header biru, lalu kartu putih berisi form.
- Input: NIK/nomor akun + kata sandi dengan tombol **"Tampilkan"** (teks, bukan ikon mata).
- Pesan bantuan langsung di halaman ("Lupa kata sandi? Hubungi kader posyandu Anda") sebagai teks biasa.
- Hindari verifikasi berlapis yang rumit bagi Warga.

---

## 7. Contoh Pola Layar

| Modul | Layar | Susunan |
|---|---|---|
| **Warga** | Beranda | Sapaan besar ("Selamat pagi, Bu Sari") → banner jadwal terdekat → 4 ubin menu |
| | Jadwal Posyandu | Kartu per tanggal, urut terdekat, status (Akan datang / Selesai) |
| | Riwayat Pemeriksaan | Daftar kartu per kunjungan → detail dengan angka besar + kesimpulan kalimat + grafik |
| | Notifikasi | Daftar kartu, dikelompokkan "Hari ini / Kemarin / Sebelumnya" |
| **Kader** | Beranda | Ringkasan hari ini (jumlah hadir) → tombol besar "Cari Warga" → "Jadwal" |
| | Cari Warga | Field cari + hasil kartu |
| | Input Pemeriksaan | Stepper: pilih warga → isi ukuran → periksa ringkasan → simpan |
| **Puskesmas** | Dashboard | Kartu ringkasan (jumlah posyandu, kehadiran, perlu rujukan) + grafik tren + tabel |
| | Rekap & Laporan | Filter → tabel → "Unduh Laporan" |

> Fitur di luar cakupan PRD (pengingat WhatsApp, tombol bantuan mengambang, kartu QR, pemindaian QR) **tidak** ada di sistem ini, jadi tidak ada komponennya. Petunjuk penggunaan ditaruh **langsung di halaman** sebagai teks bantuan.

---

## 8. Ikonografi & Gambar

- Ikon **outline tebal** (stroke 2–2.5 px), sudut membulat, ukuran **28–40 px**.
- Gunakan ikon yang lazim: kalender, jam, orang, lonceng, rumah, tanda centang, tanda seru.
- Ilustrasi sederhana bergaya flat dengan palet biru–krem, tanpa detail kecil.
- Foto bila diperlukan: wajah ramah, bukan stok yang terlalu "korporat".
- Ikon dalam kotak `#E3EEF5` (radius 12) dengan warna ikon `#16587B`.

---

## 9. Interaksi & Motion

- Transisi singkat dan lembut: 150–250 ms, ease-in-out.
- **Tidak ada** animasi otomatis yang berulang, carousel yang berputar sendiri, atau konten yang bergerak.
- Tekan tombol: perubahan warna + scale 0.98; jangan mengandalkan animasi kecil sebagai satu-satunya umpan balik.
- Loading: indikator **teks + spinner** ("Sedang memuat data…"); untuk daftar gunakan skeleton `#E8DFC8`.
- Hormati `prefers-reduced-motion`.
- Aksi utama hanya memakai **ketuk biasa**; hindari swipe, drag, tekan lama, dan gestur multi-jari.

---

## 10. Aksesibilitas (Wajib)

- Target sentuh minimal **48 × 48 px** (rekomendasi 56 px), jarak antar target ≥ 12 px.
- Teks minimum **16 px**, body **18 px**.
- Kontras minimal WCAG **AA**, target **AAA** untuk teks utama.
- Status tidak boleh hanya berupa warna (sertakan ikon dan teks).
- Semua form: label terlihat, urutan fokus keyboard logis, pesan error terhubung dengan field (`aria-describedby`).
- Semua ikon interaktif punya teks (terlihat atau `aria-label`).
- Struktur heading berurutan (`h1` → `h2` → `h3`) dan atribut `lang="id"`.
- Halaman tetap berfungsi pada layar kecil, orientasi portrait, dan pembesaran 200 %.
- Koneksi lambat: halaman ringan, data penting tampil lebih dulu, ada status memuat yang jelas.

---

## 11. Bahasa & Microcopy

| Hindari | Gunakan |
|---|---|
| Dashboard | Beranda / Ringkasan |
| Submit | Simpan / Kirim |
| Log / History | Riwayat |
| Error 404 | "Halaman tidak ditemukan. Silakan kembali ke Beranda." |
| Invalid input | "NIK harus 16 angka." |
| Logout | Keluar |
| Filter | Pilih / Saring |

Nada: sopan, hangat, langsung ("Selamat pagi, Bu Sari"). Kalimat pendek, kata kerja aktif, tanpa singkatan medis tanpa penjelasan (mis. tulis "Lingkar Kepala", bukan "LK" saja).

---

## 12. Do & Don't

**Do**
- Putih untuk kartu, `#F5EEDD` untuk latar, `#16587B` untuk aksi utama dan header.
- Satu tugas per layar, tombol besar, teks besar.
- Sertakan kesimpulan dalam kalimat pada setiap angka atau grafik.
- Uji dengan pengguna lansia sungguhan sebelum dikembangkan lebih jauh.

**Don't**
- Jangan gunakan `#84B3CE` untuk teks atau ikon penting di atas putih.
- Jangan memakai menu hamburger, swipe, atau ikon tanpa teks.
- Jangan tampilkan poin, level, atau badge dari referensi (tidak relevan untuk posyandu).
- Jangan pakai teks di bawah 16 px atau abu-abu pucat.
- Jangan sembunyikan aksi penting di balik tekan lama atau hover.

---

## 13. Design Tokens

### CSS Variables

```css
:root {
  /* Core */
  --color-white: #FFFFFF;
  --color-primary: #16587B;
  --color-secondary: #84B3CE;
  --color-background: #F5EEDD;

  /* Derived */
  --color-primary-dark: #0E3D57;
  --color-primary-tint: #E3EEF5;
  --color-border: #E8DFC8;
  --color-text: #12303F;
  --color-text-secondary: #4A6676;
  --color-text-disabled: #8FA3AF;

  /* Semantic */
  --color-success: #1F7A47;
  --color-success-bg: #E4F3EA;
  --color-warning: #9A6200;
  --color-warning-bg: #FCF1D6;
  --color-danger: #B93030;
  --color-danger-bg: #FBE7E7;

  /* Typography (rem, base 16px) */
  --font-sans: "Poppins", "Atkinson Hyperlegible", system-ui, sans-serif;
  --text-body: 1.125rem;      /* 18px */
  --text-caption: 1rem;       /* 16px */
  --text-h3: 1.25rem;         /* 20px */
  --text-h2: 1.375rem;        /* 22px */
  --text-h1: 1.75rem;         /* 28px */
  --text-display: 2.25rem;    /* 36px */

  /* Shape & spacing */
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-xl: 24px;
  --tap-min: 48px;
  --tap-comfort: 56px;
  --page-padding: 20px;
  --nav-height: 72px;         /* bottom nav */
  --fab-size: 64px;           /* tombol bulat tengah */
  --fab-lift: 24px;           /* seberapa jauh menonjol ke atas bar */

  /* Shadow */
  --shadow-1: 0 2px 8px rgba(22, 88, 123, 0.10);
  --shadow-2: 0 8px 24px rgba(22, 88, 123, 0.18);
}

html { font-size: 100%; }                 /* hormati pengaturan teks pengguna */
body { font-size: var(--text-body); line-height: 1.6; color: var(--color-text); background: var(--color-background); font-family: var(--font-sans); }
:focus-visible { outline: 3px solid var(--color-secondary); outline-offset: 2px; }
```

### Tailwind Config

```js
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: "#16587B", dark: "#0E3D57", tint: "#E3EEF5" },
        secondary: "#84B3CE",
        cream: { DEFAULT: "#F5EEDD", dark: "#E8DFC8" },
        ink: { DEFAULT: "#12303F", soft: "#4A6676", muted: "#8FA3AF" },
        success: { DEFAULT: "#1F7A47", bg: "#E4F3EA" },
        warning: { DEFAULT: "#9A6200", bg: "#FCF1D6" },
        danger: { DEFAULT: "#B93030", bg: "#FBE7E7" },
      },
      fontSize: {
        body: ["1.125rem", { lineHeight: "1.75rem" }],
        caption: ["1rem", { lineHeight: "1.5rem" }],
        h3: ["1.25rem", { lineHeight: "1.75rem" }],
        h2: ["1.375rem", { lineHeight: "1.875rem" }],
        h1: ["1.75rem", { lineHeight: "2.25rem" }],
        display: ["2.25rem", { lineHeight: "2.75rem" }],
      },
      minHeight: { tap: "48px", comfort: "56px" },
      borderRadius: { sm: "8px", md: "12px", lg: "16px", xl: "24px" },
      boxShadow: {
        card: "0 2px 8px rgba(22,88,123,0.10)",
        float: "0 8px 24px rgba(22,88,123,0.18)",
      },
      fontFamily: { sans: ["Poppins", "Atkinson Hyperlegible", "system-ui", "sans-serif"] },
    },
  },
};
```

---

## 14. Checklist Implementasi & Uji

**Implementasi**
- [ ] Body 18 px, teks minimum 16 px, dukung zoom 200 %
- [ ] Semua tombol ≥ 56 px, dengan teks kata kerja
- [ ] Ikon selalu disertai label
- [ ] Bottom nav 4 tab + tombol bulat di tengah, berlabel (mobile); sidebar tetap (desktop)
- [ ] Form bertahap dengan ringkasan sebelum simpan
- [ ] Konfirmasi sebelum simpan/hapus data penting
- [ ] Status memakai ikon + teks + warna
- [ ] Pesan error menjelaskan cara memperbaiki
- [ ] Draf isian tersimpan otomatis

**Uji dengan pengguna**
- [ ] Minimal 5 orang tua (warga) menyelesaikan: melihat jadwal, membuka riwayat, membaca notifikasi
- [ ] Minimal 3 kader menyelesaikan: cari warga, input pemeriksaan, simpan
- [ ] Catat titik yang membuat pengguna ragu atau salah tekan, lalu perbaiki
