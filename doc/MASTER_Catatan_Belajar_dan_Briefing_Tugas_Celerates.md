# MASTER CATATAN BELAJAR & BRIEFING TUGAS

## UI/UX Design, Design Thinking, Figma, Foundations of Web Development, Frontend React, Database, Agile/Scrum, dan Git/GitHub

**Dokumen acuan belajar dan pengerjaan tugas | Celerates Acceleration Program 2026**

Dokumen ini menggabungkan lima catatan pembelajaran menjadi satu panduan terpadu. Isinya disusun dari pemahaman masalah pengguna, proses desain, pembuatan antarmuka, implementasi web, integrasi data, sampai pengelolaan proyek dan pengumpulan tugas.

> **Cara membaca penanda dalam dokumen**
> - **Materi inti**: konsep yang tercantum dalam catatan pembelajaran.
> - **Tugas pada sumber**: instruksi atau challenge yang memang dicatat sebagai tugas dalam materi.
> - **Briefing/latihan terarah**: panduan praktik yang disusun untuk membantu menerapkan materi. Bagian ini tidak otomatis berarti tugas resmi dari mentor.
> - **Catatan yang perlu dikonfirmasi**: bagian yang pada sumber memiliki keterbatasan informasi, perbedaan istilah, atau detail teknis yang sebaiknya disesuaikan dengan arahan pengajar dan versi tools yang digunakan.

---

# DAFTAR ISI

1. [Peta Besar Pembelajaran dan Alur Pengerjaan Proyek](#1-peta-besar-pembelajaran-dan-alur-pengerjaan-proyek)
2. [Fondasi UI dan UX](#2-fondasi-ui-dan-ux)
3. [Design Thinking: Empathize sampai Test](#3-design-thinking-empathize-sampai-test)
4. [Prinsip Visual, Typography, dan Color Theory](#4-prinsip-visual-typography-dan-color-theory)
5. [Design System, Figma Component, Responsive UI, dan Prototype](#5-design-system-figma-component-responsive-ui-dan-prototype)
6. [Foundations of Web Development](#6-foundations-of-web-development)
7. [JavaScript Fundamental dan Asynchronous Programming](#7-javascript-fundamental-dan-asynchronous-programming)
8. [Frontend Development dengan React](#8-frontend-development-dengan-react)
9. [Routing, API, Backend Integration, Authentication, dan Redux Toolkit](#9-routing-api-backend-integration-authentication-dan-redux-toolkit)
10. [Database SQL dan Relasi Data](#10-database-sql-dan-relasi-data)
11. [Agile, Scrum, Waterfall, dan Dokumentasi Proyek](#11-agile-scrum-waterfall-dan-dokumentasi-proyek)
12. [Git dan GitHub](#12-git-dan-github)
13. [Briefing Tugas dan Panduan Pengumpulan](#13-briefing-tugas-dan-panduan-pengumpulan)
14. [Alur Kerja Terpadu untuk Mengerjakan Sebuah Proyek](#14-alur-kerja-terpadu-untuk-mengerjakan-sebuah-proyek)
15. [Checklist Kualitas dan Definition of Done](#15-checklist-kualitas-dan-definition-of-done)
16. [Glosarium](#16-glosarium)
17. [Catatan dan Hal yang Perlu Dikonfirmasi](#17-catatan-dan-hal-yang-perlu-dikonfirmasi)

---

# 1. PETA BESAR PEMBELAJARAN DAN ALUR PENGERJAAN PROYEK

Materi-materi dalam program ini saling berkaitan. UI/UX membantu menentukan masalah dan pengalaman yang ingin diselesaikan. Design System menjaga konsistensi visual. HTML, CSS, dan JavaScript menjadi fondasi implementasi web. React membantu membangun UI yang modular dan dinamis. API dan database mengelola pertukaran serta penyimpanan data. Git/GitHub dan Scrum membantu mengatur proses pengerjaan.

## 1.1 Peta keterkaitan materi

```text
MASALAH / KEBUTUHAN PENGGUNA
            |
            v
       UX RESEARCH
            |
            v
       DESIGN THINKING
 Empathize -> Define -> Ideate -> Prototype -> Test
            |
            v
  USER FLOW / WIREFRAME / UI DESIGN
            |
            v
 DESIGN PRINCIPLES + TYPOGRAPHY + COLOR
            |
            v
 DESIGN SYSTEM + COMPONENT + RESPONSIVE UI
            |
            v
       DESIGN HANDOFF
            |
            v
 HTML + CSS + JAVASCRIPT
            |
            v
           REACT
            |
            v
 ROUTING + API + AUTHENTICATION + REDUX
            |
            v
     BACKEND + DATABASE SQL
            |
            v
 TESTING + DOCUMENTATION + DEPLOYMENT
            |
            v
      EVALUATION / ITERATION
```

Git/GitHub dan Agile/Scrum digunakan sepanjang proses, bukan hanya di akhir.

## 1.2 Hasil yang diharapkan dari setiap tahap

| Tahap | Pertanyaan utama | Output yang dapat dihasilkan |
|---|---|---|
| Memahami masalah | Siapa yang mengalami masalah dan apa kebutuhannya? | Catatan riset, empathy map, stakeholder map |
| Define | Masalah inti apa yang perlu diselesaikan? | Persona, problem statement, HMW |
| Ideate | Solusi apa saja yang mungkin? | Kumpulan ide, affinity map, priority matrix |
| Merancang alur | Bagaimana pengguna menyelesaikan tugas? | Sitemap, task flow, flowchart, wireflow |
| Merancang tampilan | Bagaimana antarmuka menyampaikan informasi? | Wireframe, UI design, design system |
| Prototyping | Bagaimana alur dan interaksi akan dicoba? | Prototype low-fidelity atau high-fidelity |
| Implementasi | Bagaimana desain menjadi aplikasi yang berjalan? | HTML/CSS/JS atau aplikasi React |
| Integrasi | Bagaimana aplikasi bertukar data? | API, autentikasi, database |
| Pengelolaan proyek | Bagaimana pekerjaan dibagi dan dipantau? | Backlog, sprint, Git repository |
| Validasi | Apakah hasil bekerja sesuai kebutuhan? | Hasil testing, feedback, perbaikan |
| Dokumentasi | Bagaimana orang lain memahami dan menjalankan proyek? | README, dokumentasi API, panduan penggunaan |

**Prinsip utama:** jangan langsung membuat tampilan atau menulis kode sebelum memahami kebutuhan dan batasan tugas. Pastikan hasil akhir menjawab masalah, dapat digunakan, berjalan dengan baik, serta dapat dijelaskan.

---

# 2. FONDASI UI DAN UX

## 2.1 Pengertian UI dan UX

**UI (User Interface)** adalah bagian antarmuka yang dilihat dan digunakan secara langsung oleh pengguna. Contohnya tombol, warna, ikon, tipografi, tata letak, menu, kartu, dan form.

**UX (User Experience)** adalah pengalaman pengguna ketika berinteraksi dengan produk atau layanan. UX tidak hanya terjadi di dalam satu layar, tetapi sepanjang perjalanan pengguna dari menyadari kebutuhan sampai menyelesaikan tujuan.

| UI | UX |
|---|---|
| Fokus pada apa yang dilihat dan disentuh | Fokus pada apa yang dialami dan dirasakan |
| Warna, tombol, ikon, layout, typography | Kebutuhan, tujuan, konteks, usability, kepuasan |
| Komponen dan interaction state | User journey, hambatan, kemudahan, hasil |
| Menjawab bagaimana antarmuka ditampilkan | Menjawab apakah pengalaman produk membantu pengguna |

**Hubungan UI dan UX:** UI merupakan bagian dari UX. Tampilan menarik belum tentu menghasilkan pengalaman yang baik. Produk juga harus mudah dipahami, efisien, konsisten, dan mampu membantu pengguna menyelesaikan tujuannya.

## 2.2 User journey

Pengalaman pengguna dapat dipahami melalui rangkaian berikut:

1. **Need**: pengguna menyadari kebutuhan atau masalah.
2. **Discover**: pengguna menemukan produk atau layanan.
3. **Decide**: pengguna memutuskan untuk mencoba atau menggunakan.
4. **Use**: pengguna berinteraksi dengan produk.
5. **Complete**: pengguna menyelesaikan tujuan.
6. **Return**: pengguna kembali menggunakan produk jika dibutuhkan.

Analisis UX perlu melihat keseluruhan perjalanan tersebut, bukan hanya tampilan satu halaman.

## 2.3 Karakter kerja UI/UX

- **Human-centered**: keputusan desain mempertimbangkan manusia, kebutuhan, konteks, dan masalah pengguna.
- **Kolaboratif**: proses melibatkan user, UX/UI designer, product manager, developer, serta business/stakeholder.
- **Berbasis bukti**: keputusan sebaiknya berasal dari data riset dan pengujian, bukan hanya selera desainer.
- **Iteratif**: desain dapat diperbaiki setelah ditemukan masalah atau masukan baru.

## 2.4 Peran AI dalam UI/UX

AI dapat membantu mengeksplorasi alternatif ide, merangkum data, menghasilkan variasi awal, serta mempercepat prototyping. Namun, desainer tetap bertanggung jawab untuk:

- Memahami pengguna dan konteks masalah.
- Memastikan hasil AI sesuai kebutuhan dan tidak mengandung asumsi yang keliru.
- Memvalidasi ide dan desain kepada pengguna.
- Mempertimbangkan aksesibilitas, etika, privasi, dan dampak solusi.

AI berfungsi sebagai alat bantu kerja, bukan pengganti riset dan penilaian desainer.

---

# 3. DESIGN THINKING: EMPATHIZE SAMPAI TEST

## 3.1 Pengertian Design Thinking

Design Thinking adalah pendekatan pemecahan masalah yang berpusat pada manusia. Pendekatan ini membantu tim memahami kebutuhan pengguna, mendefinisikan masalah secara tepat, menghasilkan ide, membuat representasi solusi, dan mengujinya.

Design Thinking dapat diterapkan di berbagai bidang, tidak hanya desain aplikasi.

### Tiga unsur inovasi

| Unsur | Makna | Pertanyaan pemeriksaan |
|---|---|---|
| **Desirability** | Solusi diinginkan dan dibutuhkan manusia | Apakah pengguna membutuhkan atau menginginkan solusi ini? |
| **Feasibility** | Solusi layak dibuat secara teknis | Apakah teknologi dan kemampuan tim memungkinkan? |
| **Viability** | Solusi layak secara ekonomi atau operasional | Apakah solusi dapat dipertahankan dan memberi nilai? |

Solusi yang baik perlu mempertimbangkan ketiga unsur tersebut.

### Lima tahap Design Thinking

1. **Empathize**: memahami pengguna.
2. **Define**: merumuskan masalah inti.
3. **Ideate**: menghasilkan dan memilih ide.
4. **Prototype**: membuat bentuk awal solusi.
5. **Test**: menguji solusi kepada pengguna.

Alurnya tidak selalu lurus. Jika hasil ideasi belum menjawab masalah, tim dapat kembali ke Define atau Empathize.

## 3.2 Tahap Empathize

Empathize adalah tahap memahami masalah, kebutuhan, perasaan, perilaku, dan keinginan pengguna dari sudut pandang mereka sendiri.

Prinsip pentingnya adalah **You are NOT your users**. Desainer tidak boleh menganggap pengalaman pribadinya otomatis sama dengan pengalaman target pengguna.

### A. UX Research

UX Research adalah proses mengumpulkan informasi agar keputusan desain berdasarkan pemahaman pengguna.

| Jenis riset | Karakteristik | Kegunaan |
|---|---|---|
| **Kualitatif** | Data berupa cerita, alasan, pengalaman, opini, dan perilaku | Menggali motivasi, kebutuhan, hambatan, dan konteks |
| **Kuantitatif** | Data angka dan pengukuran yang lebih terstruktur | Melihat jumlah, frekuensi, pola, dan kecenderungan |

Keduanya saling melengkapi. Data kualitatif membantu memahami alasan di balik perilaku, sedangkan data kuantitatif membantu melihat seberapa sering atau seberapa besar suatu pola terjadi.

### B. Teknik pengumpulan data

- **Desk Research**: mengumpulkan data dari sumber yang sudah tersedia, misalnya laporan, artikel penelitian, statistik, atau dokumentasi resmi. Catatan modul mengingatkan agar Wikipedia tidak digunakan sebagai sumber utama yang dianggap reliabel.
- **Interview**: wawancara untuk memahami pengalaman dan alasan pengguna.
- **Focus Group Discussion (FGD)**: diskusi terarah dengan beberapa peserta.
- **Survey/Kuesioner**: mengumpulkan jawaban dari sejumlah responden dengan pertanyaan terstruktur.
- **Usability Testing**: meminta pengguna mencoba produk atau prototype untuk melihat apakah tugas dapat diselesaikan dengan mudah.

### C. Praktik riset yang baik

1. Pahami kebutuhan dan perilaku pengguna.
2. Perhatikan perbedaan perilaku antarpengguna.
3. Lakukan riset pada tahap proyek yang relevan, bukan hanya di awal.
4. Gunakan usability testing untuk menemukan fitur yang perlu ditambah atau diperbaiki.
5. Komunikasikan temuan kepada pihak terkait.

### D. Stakeholder dan UPPS

Stakeholder adalah individu atau organisasi yang terlibat dalam proyek atau terdampak oleh hasilnya.

Pengelompokan yang digunakan dalam materi adalah **UPPS**:

- **User**: orang yang menggunakan produk.
- **Provider**: pihak yang menyediakan layanan.
- **Supplier**: pihak yang menyediakan barang atau kebutuhan pendukung.
- **Supporter**: pihak yang mendukung, mengawasi, atau membantu ekosistem.

Contoh stakeholder pada konteks pangan dalam materi meliputi petani, pasar tradisional, pemerintah, BPOM, dan MUI. Stakeholder aktual harus disesuaikan dengan konteks proyek.

### E. Empathy Map

Empathy Map digunakan untuk mengelompokkan temuan riset ke dalam empat kuadran. Persona atau representasi pengguna ditempatkan di bagian tengah.

| Kuadran | Hal yang dipetakan | Contoh dari materi |
|---|---|---|
| **Says** | Hal yang diucapkan pengguna | "Aku tidak mau terus minta tolong." |
| **Thinks** | Hal yang dipikirkan pengguna | "Pengupas ini tidak nyaman di tanganku." |
| **Does** | Perilaku atau tindakan pengguna | Menghindari mengupas sayur saat sendirian |
| **Feels** | Emosi yang dirasakan | Frustrasi dan sedikit malu |

**Cara mengerjakan Empathy Map:**

1. Kumpulkan hasil interview, observasi, survey, atau sumber riset lain.
2. Pisahkan fakta, kutipan, perilaku, dan interpretasi.
3. Tempatkan informasi ke kuadran yang sesuai.
4. Cari pola dan kontradiksi, misalnya apa yang diucapkan berbeda dengan yang dilakukan.
5. Gunakan hasilnya sebagai masukan untuk persona dan Define.

Jangan membuat kutipan seolah-olah berasal dari responden jika tidak pernah disampaikan. Jika menggunakan interpretasi, tandai sebagai interpretasi.

## 3.3 User Persona

User Persona adalah karakter fiktif yang dibangun berdasarkan hasil riset untuk mewakili kelompok pengguna dengan pola kebutuhan dan perilaku tertentu. Persona bukan karakter hasil imajinasi bebas.

### Fungsi persona

- Membantu tim memahami target pengguna.
- Memvisualisasikan hasil riset dalam bentuk yang mudah dibaca.
- Membantu menyelaraskan pemahaman antaranggota tim atau divisi.
- Menjadi acuan saat menentukan fitur, alur, dan prioritas desain.

### Anatomi persona: 11 elemen

1. **Profile Image**: gambar representatif.
2. **Quote**: kutipan yang menggambarkan kebutuhan atau pandangan pengguna.
3. **Profile Information**: usia, pendidikan, status, pekerjaan, lokasi, dan tech literacy.
4. **Header**: nama persona dan deskriptor singkat.
5. **Bio**: gambaran latar belakang dan konteks pengguna.
6. **Personality**: karakter atau kecenderungan yang relevan.
7. **Favorite Apps**: aplikasi yang biasa digunakan.
8. **Pain Points**: hambatan atau masalah utama.
9. **Behaviors**: kebiasaan dan pola perilaku.
10. **Goals**: tujuan yang ingin dicapai.
11. **Core Needs**: kebutuhan inti yang perlu dipenuhi.

### Segmentasi pengguna: empat kuadran

| Jenis | Hal yang dilihat |
|---|---|
| **Geographic** | Lokasi pengguna |
| **Psychographic** | Sikap, nilai, motivasi, dan minat |
| **Behavioral** | Perilaku terhadap produk atau layanan |
| **Demographic** | Usia, status, pendidikan, dan karakteristik demografis lain |

### Langkah menyusun persona

1. Lakukan riset terlebih dahulu.
2. Lakukan segmentasi berdasarkan data.
3. Temukan pola yang berulang di antara pengguna.
4. Susun persona menggunakan elemen yang relevan.
5. Materi menyarankan mulai dari 3 sampai 5 persona kandidat sampai persona yang paling tepat terlihat.
6. Komunikasikan hasilnya kepada tim.

## 3.4 Tahap Define

Define bertujuan menganalisis dan menyintesis temuan Empathize untuk menemukan masalah inti. Hasilnya dirumuskan dalam **Problem Statement** yang menjadi arah untuk tahap Ideate.

### Prinsip Problem Statement

1. **Berfokus pada pengguna**. Hindari rumusan seperti "kita perlu membuat fitur" atau "produk harus memiliki".
2. **Cukup luas** agar membuka banyak kemungkinan solusi.
3. **Cukup terkelola** agar masalah tetap memiliki arah dan tidak terlalu umum.

### Teknik The Four W's

| Elemen | Pertanyaan | Contoh kasus Elgi |
|---|---|---|
| **Who** | Siapa yang mengalami masalah? | Mahasiswa yang mengandalkan LMS kampus untuk banyak mata kuliah |
| **What** | Apa masalahnya? | Tidak ada notifikasi tugas/deadline dan informasi tersebar di tiap course |
| **Where** | Di mana atau dalam konteks apa masalah terjadi? | Dashboard dan halaman course LMS saat mahasiswa sibuk kuliah serta organisasi |
| **Why** | Mengapa masalah ini penting? | Keterlambatan menurunkan nilai dan menambah stres |

### How Might We (HMW)

HMW berarti **How Might We** atau **Bagaimana Kita Bisa**. HMW mengubah problem statement menjadi pertanyaan yang berfokus pada tujuan pengguna, bukan solusi tertentu.

| Jenis | Contoh |
|---|---|
| Masalah | Mahasiswa sering melewatkan deadline karena LMS tidak memberi tahu secara jelas |
| HMW kurang tepat | "How might we make students check the LMS more often?" Rumusan ini membebankan masalah kepada pengguna dan mengarah pada perilaku tertentu |
| HMW lebih tepat | "How might we make it easier for students to know what's due, so they never miss a deadline again?" |

**Pola HMW:**

`How might we make it easier for [user] to [tujuan], so that [hasil yang diinginkan]?`

Pemeriksaan kualitas HMW:

- Berfokus pada pengguna.
- Tidak menyebut fitur atau solusi spesifik.
- Cukup terbuka untuk memunculkan beberapa ide.
- Tetap cukup spesifik agar tim memahami tujuan yang ingin dicapai.

### Competitive Analysis

Riset kompetitor membandingkan produk sejenis untuk melihat fitur, pengalaman, kelebihan, dan kekurangannya.

Hal yang dapat dianalisis:

- Mengapa pengguna juga menggunakan produk kompetitor?
- Fitur apa yang tersedia atau tidak tersedia?
- Hambatan apa yang ditemukan di produk kompetitor?
- Apakah produk kompetitor lebih mudah digunakan?
- Peluang apa yang belum dipenuhi oleh produk yang sudah ada?

Gunakan tabel perbandingan fitur atau hasil usability testing. Jangan menyimpulkan kualitas hanya berdasarkan tampilan visual.

## 3.5 Tahap Ideate

Ideate adalah tahap menghasilkan sebanyak mungkin ide sebelum melakukan seleksi. Tujuan awalnya memperluas perspektif, bukan langsung mencari satu jawaban.

### Tiga teknik utama

#### 1. Brainwriting

Brainwriting membuat peserta menulis ide secara mandiri terlebih dahulu agar satu orang yang dominan tidak menguasai diskusi.

- **Write alone**: setiap orang menulis minimal 3 ide, satu sticky note untuk satu ide.
- **Pass it on**: catatan diteruskan ke anggota lain untuk dikembangkan.
- **Pool together**: ide dikumpulkan. Target contoh dalam materi adalah 8 sampai 10 ide atau lebih.

#### 2. Affinity Mapping

Affinity Mapping mengelompokkan ide yang mirip menjadi tema atau kategori.

Contoh kelompok dari kasus Elgi:

- **Task Monitoring**: unified dashboard, progress tracker.
- **Reminders**: push notification, email digest.
- **Prioritization**: smart auto-sort, urgency tags.
- **Task Input**: quick-add task, calendar sync.

#### 3. Action Priority Matrix

Action Priority Matrix memetakan ide berdasarkan **Impact** dan **Effort**.

| | Effort rendah | Effort tinggi |
|---|---|---|
| **Impact tinggi** | **Do Next**: dapat memberi nilai tinggi dengan usaha relatif rendah | **Prioritize**: bernilai tinggi tetapi membutuhkan usaha besar |
| **Impact rendah** | **Fill-in**: dapat dikerjakan saat ada kapasitas | **Defer**: ditunda karena nilai rendah dan usaha besar |

Keputusan penempatan harus disertai alasan. Alasan mengapa ide dianggap berdampak atau membutuhkan usaha tertentu lebih penting daripada sekadar nama kuadrannya.

Jika tim kehabisan ide, kembali ke Empathize atau Define untuk memahami masalah dengan lebih baik.

## 3.6 User Flow dan Information Architecture

### A. Information Architecture (IA)

Information Architecture adalah proses mengorganisasi, menyusun, dan memberi label pada informasi agar pengguna dapat menemukan konten dengan usaha yang lebih sedikit.

**Sitemap** merupakan peta struktur informasi atau halaman produk. Sitemap membantu tim memahami hubungan antarbagian sebelum menyusun detail layar.

### B. Tiga bentuk User Flow

| Bentuk | Isi | Cocok untuk | Batasan |
|---|---|---|---|
| **Task Flow** | Urutan langkah linear untuk satu jalur ideal | Menyusun happy path secara cepat | Tidak memperlihatkan tampilan UI dan percabangan lengkap |
| **Flowchart** | Alur proses beserta keputusan dan percabangan | Menunjukkan logika dan kemungkinan kondisi | Tidak memperlihatkan bentuk layar secara visual |
| **Wireflow** | Flowchart yang dihubungkan dengan tampilan wireframe | Menjelaskan logika sekaligus tampilan layar untuk handoff | Memerlukan lebih banyak detail daripada task flow |

Contoh Task Flow login:

`Login Screen -> Input Email -> Input Password -> Klik Login -> Berhasil`

Contoh kondisi dalam Flowchart:

`Klik Login -> Sudah terdaftar? -> Ya: validasi akun -> Berhasil / Tidak: arahkan ke Register`

### C. Wireframe

Wireframe adalah blueprint atau kerangka layar yang menunjukkan struktur, layout, navigasi, dan organisasi konten. Umumnya dibuat sederhana dan berfokus pada penempatan elemen, bukan warna atau dekorasi.

### D. Wireflow

Wireflow menggabungkan wireframe dan flowchart. Setiap tahapan alur dapat dilihat bersama tampilan layar yang relevan.

## 3.7 Tahap Prototype

Prototype adalah representasi awal dari solusi yang dapat dilihat, diklik, atau dicoba oleh pengguna. Prototype membantu memeriksa pengalaman sebelum biaya development menjadi besar.

### Mengapa prototype penting?

- Menguji pengalaman sebelum development.
- Menemukan bagian alur yang rusak atau membingungkan.
- Mengubah ide saat biaya perubahan masih rendah.
- Mengumpulkan feedback tanpa harus membangun sistem penuh.
- Mengurangi kesalahan sebelum produk dirilis.

### Empat langkah membuat prototype

1. **Decide what to prototype**: tentukan flow, layar, atau interaksi yang ingin diuji.
2. **Choose the right fidelity**: pilih tingkat detail sesuai tujuan pengujian.
3. **Build the prototype**: buat representasi layar dan interaksi.
4. **Make it ready to experience**: hubungkan layar dan interaksi agar alurnya bisa dicoba.

### Low-Fidelity dan High-Fidelity

| Low-Fidelity | High-Fidelity |
|---|---|
| Detail rendah dan cepat dibuat | Detail visual dan interaksi lebih lengkap |
| Fokus pada alur inti, fungsi, dan navigasi | Fokus pada visual hierarchy, konten realistis, dan pengalaman mendekati produk akhir |
| Cocok untuk eksplorasi awal dan iterasi cepat | Cocok untuk demo kepada stakeholder atau pengujian detail |
| Dapat berupa wireframe dan clickable flow | Menampilkan visual yang lebih mendekati hasil akhir |

---

# 4. PRINSIP VISUAL, TYPOGRAPHY, DAN COLOR THEORY

## 4.1 Design Principle

Design Principle adalah pedoman dan pertimbangan yang digunakan desainer untuk menghasilkan desain yang mudah digunakan dan menyenangkan. Prinsip-prinsip ini saling bekerja sama.

Salah satu contoh adalah **KISS (Keep It Simple, Stupid)**, yaitu membuat desain sesederhana mungkin agar pengguna, termasuk non-ahli, tidak kebingungan.

### Prinsip desain yang dibahas dalam slide

Materi menyebut "10 prinsip", tetapi isi slide yang dirangkum memuat 9 prinsip berikut. Catatan ini mempertahankan jumlah yang benar-benar tercantum pada materi.

| Prinsip | Penjelasan |
|---|---|
| **Contrast** | Perbedaan antar elemen agar masing-masing dapat dibedakan dan bagian penting menonjol |
| **Balance** | Keseimbangan bobot visual, baik simetris maupun asimetris |
| **Emphasis** | Membuat elemen tertentu menjadi pusat perhatian atau meminimalkan elemen lain |
| **Proportion** | Hubungan ukuran relatif antar elemen |
| **Hierarchy** | Tingkatan kepentingan informasi yang terlihat melalui ukuran, posisi, atau gaya |
| **Rhythm** | Pengaturan jarak dan pengulangan elemen untuk membangun kesan tenang atau dinamis |
| **White Space** | Ruang kosong yang menghindari tampilan sesak dan membantu fokus |
| **Variety** | Variasi visual melalui warna, tipografi, gambar, atau tekstur agar tidak monoton |
| **Unity** | Kesatuan dan hubungan visual antar elemen agar desain terasa terpadu |

## 4.2 Design Guideline

Design Guideline adalah kumpulan rekomendasi untuk menerapkan prinsip desain dan menjaga pengalaman pengguna.

Aspek yang diperhatikan antara lain:

- **Intuitiveness**: mudah dipahami tanpa banyak penjelasan.
- **Learnability**: mudah dipelajari oleh pengguna baru.
- **Efficiency**: membantu pengguna menyelesaikan tugas dengan efisien.
- **Consistency**: pola dan tampilan konsisten.
- Typography, Color Theory, Layout, Accessibility, dan User Experience.

Manfaat Design Guideline:

1. Membangun bahasa desain yang jelas dan konsisten.
2. Mengurangi waktu pengembangan.
3. Meningkatkan usability.
4. Meningkatkan brand recognition.
5. Menghindari kesalahan umum dan membantu aksesibilitas.

Contoh guideline yang dikenal dalam materi: **Material Design** dari Google dan **Human Interface Guidelines (HIG)** dari Apple.

## 4.3 Typography

Typography adalah seni menata huruf dan teks agar terbaca, jelas, dan menarik. Tipografi memengaruhi cara pengguna memahami informasi, mengenali brand, dan mengambil keputusan.

### Tiga aspek dasar tipografi

| Aspek | Makna |
|---|---|
| **Readability** | Seberapa nyaman dan menarik teks untuk dibaca sebagai rangkaian informasi |
| **Legibility** | Seberapa mudah bentuk huruf dikenali tanpa usaha ekstra |
| **Visibility** | Seberapa jelas teks terlihat dari jarak atau kondisi tertentu |

### Tujuh elemen tipografi

1. **Fonts dan Typeface**: typeface adalah keluarga desain huruf, sedangkan font merupakan variasi dari typeface seperti weight dan ukuran.
2. **Contrast**: perbedaan untuk menekankan pesan.
3. **Consistency**: penggunaan gaya yang teratur agar antarmuka tidak membingungkan.
4. **White Space**: ruang di sekitar teks dan elemen visual.
5. **Alignment**: penyelarasan teks, grafik, dan gambar.
6. **Color**: warna teks untuk menonjolkan pesan dan membangun tone.
7. **Hierarchy**: tingkatan informasi dari judul hingga isi.

### Jenis Typeface

| Jenis | Ciri | Contoh atau catatan |
|---|---|---|
| **Serif** | Memiliki kait di ujung huruf | Times New Roman, Georgia, Cambria, Garamond |
| **Sans Serif** | Tidak memiliki kait | Arial, Roboto, Poppins, Montserrat |
| **Decorative** | Bentuk unik dan menarik perhatian | Cocok untuk penggunaan khusus, perlu diuji keterbacaannya |
| **Script/Cursive** | Menyerupai tulisan tangan | Gunakan huruf besar-kecil, bukan seluruhnya huruf kapital menurut catatan materi |

### Cara memilih Typeface

1. Sesuaikan dengan personality brand.
2. Pertimbangkan tone pesan.
3. Utamakan fungsi dan keterbacaan.
4. Amati referensi tipografi yang sesuai.
5. Uji dengan pengguna nyata.

Dalam desain produk digital, jangan memilih font hanya karena terlihat estetik. Periksa keterbacaan pada ukuran kecil, jarak baca, kontras, dan konsistensi.

## 4.4 Color Theory

Color Theory adalah panduan menggunakan warna untuk berkomunikasi secara visual. Warna dapat memengaruhi kesan, emosi, dan pengenalan identitas brand. Catatan slide mengutip riset Colorcom yang menyebut konsumen membutuhkan sekitar 90 detik untuk menilai produk secara bawah sadar dan 90% penilaian tersebut didasarkan pada warna. Angka ini dipertahankan sebagai klaim yang dikutip di materi.

### Color Wheel

| Kategori | Warna |
|---|---|
| **Primary** | Red, Blue, Yellow |
| **Secondary** | Orange, Green, Purple |
| **Tertiary** | Vermilion, Amber, Chartreuse, Teal, Violet, Magenta |

### Color Model

| Model | Prinsip | Penggunaan |
|---|---|---|
| **RGB**: Red, Green, Blue | Additive. Penambahan cahaya menghasilkan warna semakin terang | Digital dan web |
| **CMYK**: Cyan, Magenta, Yellow, Black | Subtractive. Warna dibentuk melalui pengurangan cahaya pada media cetak | Cetak |

### Hue, Shade, Tint, Tone

- **Hue**: warna murni.
- **Shade**: hue ditambah hitam.
- **Tint**: hue ditambah putih.
- **Tone**: hue ditambah abu-abu.

### Enam Color Scheme

| Skema | Penjelasan | Karakter |
|---|---|---|
| **Monochromatic** | Satu hue dengan variasi tint, shade, dan tone | Harmonis dan menenangkan |
| **Analogous** | Tiga warna yang bersebelahan pada color wheel | Harmonis dan menarik |
| **Complementary** | Dua warna yang berlawanan pada color wheel | Kontras kuat |
| **Split Complementary** | Satu warna dan dua warna di sekitar komplemennya | Kontras lebih lembut dengan variasi lebih luas |
| **Triadic** | Tiga warna dengan jarak sama pada color wheel | Seimbang dan berwarna |
| **Tetradic** | Empat warna yang berasal dari dua pasangan komplementer | Palet kaya, perlu pengaturan dominasi |

Contoh pasangan complementary pada materi: merah-hijau, ungu-kuning, dan biru-oranye.

### Tools warna

- **Adobe Color**: memilih skema berdasarkan aturan color wheel.
- **Coolors**: menghasilkan palet warna.

Untuk pekerjaan UI digital, simpan warna sebagai style atau token yang memiliki penamaan konsisten, bukan memilih ulang warna setiap kali membuat komponen.

---

# 5. DESIGN SYSTEM, FIGMA COMPONENT, RESPONSIVE UI, DAN PROTOTYPE

## 5.1 Design System

Design System adalah implementasi Design Guideline dalam bentuk standar terpadu yang dapat digunakan untuk membangun dan memelihara produk. Design System membantu tim menulis atau menentukan elemen sekali, lalu menggunakannya berulang kali.

### Manfaat Design System

1. Menjaga konsistensi desain.
2. Mempercepat proses kerja.
3. Memudahkan perubahan desain di masa depan.
4. Menyederhanakan kolaborasi antara designer dan coder.

Design System perlu sesuai dengan masalah dan karakter produk. Tidak semua produk harus memakai susunan visual yang sama.

### Tiga lapisan dalam hierarki

| Lapisan | Isi |
|---|---|
| **Design System** | Technical specifications, design tokens, documentation, principles, processes |
| **Pattern Library** | Templates, layouts, interactions, code snippets, components |
| **Style Guide** | Colors, typography, icons, logos, illustrations, brand guidelines |

### Atom, Molecule, Organism

| Tingkat | Makna | Contoh |
|---|---|---|
| **Atom** | Elemen dasar | Color palette, typography, icon style, button style, input field |
| **Molecule** | Gabungan elemen dasar | Action list, notification bar, tabbing, header bar |
| **Organism** | Gabungan komponen yang lebih kompleks | Popup, action sheet, notification stacked |

### Kapan Design System dibutuhkan?

- Terdapat inkonsistensi pada desain.
- Produk hadir di lebih dari satu platform.
- Produk membutuhkan lebih dari satu tema.
- Tim sering memperdebatkan keputusan desain yang sama.
- Tim membutuhkan proses kerja yang lebih cepat dan efisien.

## 5.2 Design Handoff

Design Handoff adalah proses menyerahkan desain dari tim UX/UI kepada coder atau developer.

Agar handoff berjalan baik:

1. Libatkan coder sejak awal proses.
2. Komunikasikan hasil riset, keputusan desain, dan Design System.
3. Sediakan seluruh aset yang dibutuhkan.
4. Sediakan prototype agar alur dapat dipahami.

Tools handoff yang dicatat dalam materi: **Zeplin, Figma, dan Bit**.

## 5.3 Responsive UI

Responsive UI adalah tampilan yang mampu menyesuaikan diri dengan ukuran layar dan tetap konsisten, misalnya desktop, tablet, dan mobile.

### Tiga konsep untuk memahami responsive UI

1. **Box Model**: hubungan content, padding, border, dan margin.
2. **Flexbox**: susunan elemen dapat berubah dari horizontal di desktop menjadi vertikal di layar kecil.
3. **Constraint**: aturan bagaimana objek bereaksi ketika ukuran frame berubah.

### Pengelompokan di Figma

Materi memperkenalkan Frame, Group, Auto Layout, Component, dan Section sebagai cara mengatur objek dan struktur desain.

### Layout Grid

Layout Grid membantu menyelaraskan elemen di dalam frame menggunakan baris dan kolom. Rules atau guide dapat digunakan sebagai alternatif. Column grid sering dipakai sebagai dasar layout.

### Constraint

Constraint mengatur posisi objek ketika ukuran frame berubah.

- **Horizontal**: Left, Right, Left & Right, Center, Scale.
- **Vertical**: Top, Bottom, Top & Bottom, Center, Scale.
- **Fix Scrolling**: pengaturan agar objek tetap terlihat saat halaman di-scroll, yang pada materi dicatat berada di bagian Prototype.

### Auto Layout

Auto Layout membantu mengatur susunan elemen berdasarkan arah, jarak, dan padding. Auto Layout berguna untuk komponen yang isinya dapat berubah, misalnya tombol dengan label berbeda atau daftar item.

## 5.4 Component di Figma

Component adalah elemen desain yang dapat digunakan kembali. Perubahan pada **Main Component** dapat diterapkan ke **Instance** yang terhubung dengannya.

| Ikon | Makna |
|---|---|
| Empat diamond terisi | Main Component / Master Component |
| Diamond outline | Instance |

### Main Component dan Instance

- **Main Component**: komponen induk atau sumber utama.
- **Instance**: salinan komponen yang masih terhubung dengan Main Component.
- Gunakan component untuk elemen berulang seperti tombol, input, navbar, badge, card, dan modal.

### Component Properties

| Property | Fungsi | Contoh |
|---|---|---|
| **Variant** | Membuat pilihan varian komponen | Size, state, color, toggle OFF/ON |
| **Boolean** | Mengatur properti true/false | Menampilkan atau menyembunyikan icon |
| **Instance Swap** | Memungkinkan elemen dalam instance ditukar | Mengganti icon |
| **Text** | Menentukan teks yang dapat diedit | Label tombol |

Materi menyebut hubungan parent-child pada komponen, dengan properti di parent yang menentukan bagian child yang bisa diubah. Saat mengerjakan, periksa bahwa nama property jelas dan konsisten.

## 5.5 Figma Prototyping dan Animation

Prototyping di Figma digunakan untuk membuat desain dapat diklik dan memperlihatkan perpindahan antar layar atau perubahan interaksi di dalam komponen.

### Tiga unsur koneksi

1. **Connection Node**: titik awal untuk menarik koneksi.
2. **Arrow**: garis/panah yang menunjukkan hubungan.
3. **Destination**: frame atau tujuan perpindahan.

### Dua jenis penggunaan prototype

- **Component interaction**: interaksi dalam satu component, misalnya tombol berubah dari hitam menjadi hijau.
- **Frame-to-frame**: perpindahan dari satu layar ke layar lain, misalnya Login menuju Home.

### Anatomi flow prototype

1. **Hotspot**: elemen yang diklik atau disentuh.
2. **Connection**: panah penghubung.
3. **Destination**: frame tujuan.
4. **Flow**: titik awal dan rangkaian prototype.

### Panel Prototype

Panel Prototype digunakan untuk mengatur Flow Starting Point, Interactions, Scroll Behavior, dan pengaturan prototype. Pengaturan device dapat mencakup model perangkat, preview, background, dan flow.

### Delapan bagian pengaturan animasi

| Bagian | Contoh |
|---|---|
| **Trigger** | On Click, On Tap |
| **Add Action** | Tombol tambah action |
| **Action** | Navigate To -> Destination |
| **Transition / Animation** | Move In, Dissolve, Smart Animate |
| **Easing / Curve** | Ease Out |
| **Direction** | Kiri, kanan, atas, bawah |
| **Duration** | Contoh 300 ms |
| **Preview** | Melihat hasil animasi |

Saat membuat prototype, jangan hanya menghubungkan frame. Pastikan hotspot, trigger, action, transisi, arah, easing, durasi, dan flow sudah sesuai.

---

# 6. FOUNDATIONS OF WEB DEVELOPMENT

## 6.1 Pengertian Web Development

Web Development adalah proses membangun dan memelihara website. Pekerjaan ini mencakup struktur halaman, tampilan visual, interaksi pengguna, pengolahan data, dan komunikasi dengan server.

### Frontend, Backend, dan Fullstack

| Bagian | Peran | Teknologi yang disebut dalam materi |
|---|---|---|
| **Frontend** | Bagian yang dilihat dan digunakan pengguna | HTML, CSS, JavaScript, React |
| **Backend** | Server, logika aplikasi, dan akses data | PHP, Python, JavaScript/Node.js, Express.js |
| **Database** | Menyimpan dan mengambil data | MySQL, PostgreSQL, MongoDB |
| **Server** | Menjalankan layanan aplikasi | Apache, Nginx |
| **Fullstack** | Memahami atau mengerjakan frontend dan backend | Kombinasi teknologi sesuai proyek |

Analogi restoran:

- Backend adalah dapur yang mengolah data atau pesanan.
- Frontend adalah ruang makan dan tampilan yang digunakan pelanggan.
- API adalah pramusaji yang membawa permintaan dan jawaban antara frontend dan backend.

Analogi HTML, CSS, JavaScript:

- HTML = kerangka tubuh.
- CSS = tampilan atau kulit.
- JavaScript = otak yang mengatur perilaku.

## 6.2 Cara Kerja Website: Client-Server

1. Browser bertindak sebagai **client** dan mengirim HTTP request melalui HTTP/HTTPS.
2. Server menerima dan memproses request.
3. Server mengambil atau mengubah data jika diperlukan.
4. Server mengirim HTTP response.
5. Browser merender respons agar dapat dilihat pengguna.

### Tools dasar

- **Browser**: menjalankan dan menguji website.
- **VS Code atau text editor lain**: menulis kode.
- **Live Server**: menjalankan halaman HTML lokal dan membantu melihat perubahan.
- **DevTools**: memeriksa tampilan, console, network, dan melakukan debugging.

## 6.3 HTML

HTML (HyperText Markup Language) adalah markup language untuk menyusun struktur konten web, bukan bahasa pemrograman.

### Tag, Element, Attribute

- **Tag**: instruksi yang ditulis dalam tanda kurung sudut, seperti `<p>`, `<img>`, atau `<a>`.
- **Element**: keseluruhan bagian yang terdiri dari tag pembuka, isi, dan tag penutup jika diperlukan.
- **Attribute**: informasi tambahan pada tag, misalnya `href` pada tautan atau `src` pada gambar.

Contoh:

```html
<a href="https://example.com">Buka halaman</a>
<img src="profile.jpg" alt="Foto profil pengguna">
```

### Struktur dokumen HTML5

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Judul Halaman</title>
</head>
<body>
  <h1>Judul Utama</h1>
  <p>Konten halaman.</p>
</body>
</html>
```

Bagian penting:

- `<!DOCTYPE html>`: menandakan dokumen HTML5.
- `<html>`: elemen induk dokumen.
- `<head>`: metadata dan informasi halaman.
- `<title>`: judul yang muncul pada tab browser.
- `<body>`: konten utama yang tampil di halaman.

### Tag dasar HTML

| Tag | Kegunaan |
|---|---|
| `<h1>` sampai `<h6>` | Heading dengan tingkatan kepentingan |
| `<p>` | Paragraf |
| `<br>` | Pindah baris |
| `<hr>` | Garis pemisah |
| `<strong>` | Menandai teks penting |
| `<em>` | Memberi penekanan pada teks |
| `<span>` | Pembungkus inline |
| `<div>` | Pembungkus block |
| `<img>` | Menampilkan gambar; gunakan `src` dan `alt` |
| `<a>` | Membuat hyperlink melalui `href` |

### HTML List

- `<ul>`: unordered list atau daftar bullet.
- `<ol>`: ordered list atau daftar berurutan.
- `<dl>`: description list, menggunakan `<dt>` untuk istilah dan `<dd>` untuk penjelasan.
- `<li>`: item pada daftar ul/ol.

### HTML Table

Elemen penting:

- `<table>`: wadah tabel.
- `<tr>`: baris.
- `<th>`: judul kolom.
- `<td>`: sel data.
- `colspan`: menggabungkan kolom.
- `rowspan`: menggabungkan baris.

### HTML Form

Form mengumpulkan data dari pengguna.

| Elemen | Fungsi |
|---|---|
| `<form>` | Wadah formulir, memakai `action` dan `method` |
| `<label>` | Keterangan input, dihubungkan melalui `for` dan `id` |
| `<input>` | Input satu baris seperti text, email, password, number, checkbox, radio, file, submit |
| `<textarea>` | Input teks panjang |
| `<select>` dan `<option>` | Dropdown dan pilihan |
| `<button>` | Tombol aksi atau submit |

## 6.4 CSS dan Box Model

CSS (Cascading Style Sheets) mengatur tampilan elemen HTML melalui selector dan declaration.

Contoh:

```css
.card {
  background-color: white;
  padding: 20px;
  border: 1px solid #dddddd;
  margin: 16px;
}
```

### Tiga cara menulis CSS

1. **Inline CSS**: ditulis di atribut `style` pada elemen HTML.
2. **Internal CSS**: ditulis di tag `<style>` dalam dokumen HTML.
3. **External CSS**: ditulis di file `.css` terpisah dan dihubungkan menggunakan `<link>`. Cara ini direkomendasikan untuk proyek yang lebih terstruktur.

### Box Model

Urutan lapisan dari dalam ke luar:

1. **Content**: teks, gambar, atau media.
2. **Padding**: ruang antara content dan border.
3. **Border**: garis batas elemen.
4. **Margin**: ruang di luar border, untuk jarak antarelemen.

### Shorthand margin dan padding

| Jumlah nilai | Arti |
|---|---|
| 1 nilai | Berlaku untuk semua sisi |
| 2 nilai | Atas-bawah, lalu kiri-kanan |
| 3 nilai | Atas, kiri-kanan, bawah |
| 4 nilai | Atas, kanan, bawah, kiri |

## 6.5 Properti CSS yang sering digunakan

| Kelompok | Properti | Fungsi |
|---|---|---|
| Warna | `color`, `background-color`, `opacity` | Warna teks, latar, transparansi |
| Teks | `font-family`, `font-size`, `font-weight`, `line-height`, `text-align`, `text-decoration`, `letter-spacing` | Pengaturan tipografi |
| Spasi dan ukuran | `margin`, `padding`, `gap`, `width`, `height`, `max-width`, `min-height` | Jarak dan dimensi |
| Background | `background-image`, `background-size`, `background-repeat`, `background-position` | Gambar latar |
| Efek | `box-shadow`, `text-shadow`, `transition`, `transform` | Bayangan, transisi, dan transformasi |

## 6.6 CSS Specificity

Specificity menentukan aturan CSS mana yang digunakan jika beberapa aturan menargetkan elemen yang sama.

Urutan prioritas yang dicatat dalam materi, dari tinggi ke rendah:

1. Inline style.
2. Selector ID (`#id`).
3. Selector class, pseudo-class, dan attribute (`.class`, `:hover`, `[type="text"]`).
4. Selector tag dan pseudo-element (`h1`, `::before`).
5. Universal selector (`*`).

`!important` dapat memaksa prioritas deklarasi, tetapi jangan digunakan secara berlebihan karena dapat membuat CSS sulit dikelola.

## 6.7 Display dan Flexbox

### Nilai display

- `block`: menempati baris baru dan umumnya mengambil lebar yang tersedia.
- `inline`: mengikuti alur teks dan hanya mengambil ruang sesuai konten.
- `inline-block`: sejajar seperti inline tetapi dapat diatur ukuran width dan height.
- `none`: elemen tidak ditampilkan dalam layout.
- `flex` dan `inline-flex`: mengaktifkan Flexbox.
- `grid` dan `inline-grid`: mengaktifkan CSS Grid.
- `table`: menampilkan perilaku layout seperti tabel.

### Flexbox

Flexbox merupakan sistem layout satu dimensi, yaitu mengatur item dalam baris atau kolom.

- **Flex Container**: elemen induk dengan `display: flex`.
- **Flex Items**: elemen anak di dalam container.
- `flex-direction`: mengatur arah, misalnya `row` atau `column`.
- `flex-wrap`: mengatur apakah item boleh membungkus ke baris berikutnya.
- `justify-content`: mengatur posisi pada main axis.
- `align-items`: mengatur posisi pada cross axis.
- `align-content`: mengatur distribusi antarbaris atau antarkolom saat item membungkus.

## 6.8 CSS Position

| Position | Perilaku |
|---|---|
| `static` | Posisi normal bawaan |
| `relative` | Bergeser relatif terhadap posisi awal dan tetap berada dalam aliran normal |
| `absolute` | Diposisikan relatif terhadap ancestor terdekat yang memiliki position selain static dan keluar dari aliran normal |
| `fixed` | Diposisikan terhadap viewport dan tetap saat halaman di-scroll |
| `sticky` | Mengikuti aliran normal lalu menempel pada batas tertentu ketika di-scroll |

## 6.9 Media Query dan Responsive Web

Media Query menyesuaikan CSS berdasarkan ukuran layar, orientasi, atau kondisi media. Breakpoint adalah titik ukuran layar ketika layout berubah.

Contoh:

```css
.cards {
  display: flex;
  gap: 16px;
}

@media (max-width: 768px) {
  .cards {
    flex-direction: column;
  }
}
```

Uji halaman pada desktop dan layar kecil. Pastikan tidak ada elemen yang terpotong, bertumpuk, atau membutuhkan scroll horizontal yang tidak disengaja.

## 6.10 Bootstrap dan Grid System

Bootstrap adalah framework CSS untuk membuat UI responsif lebih cepat melalui komponen dan grid system.

Bootstrap dapat digunakan melalui CDN atau instalasi lokal.

### Grid 12 kolom

- `.container` atau `.container-fluid`: pembungkus konten.
- `.row`: baris.
- `.col`, `.col-4`, `.col-md-6`: kolom.
- Total kolom dalam satu baris adalah 12.

Prefix breakpoint yang dicatat dalam materi:

| Prefix | Lebar layar |
|---|---|
| `col-` | Di bawah 576 px |
| `col-sm-` | Mulai 576 px |
| `col-md-` | Mulai 768 px |
| `col-lg-` | Mulai 992 px |
| `col-xl-` | Mulai 1200 px |
| `col-xxl-` | Mulai 1400 px |

Contoh kelas `.col-12 .col-md-4` dapat membuat kartu memenuhi lebar pada ukuran kecil dan memakai sepertiga lebar pada ukuran medium ke atas.

---

# 7. JAVASCRIPT FUNDAMENTAL DAN ASYNCHRONOUS PROGRAMMING

## 7.1 JavaScript dan ECMAScript

JavaScript adalah bahasa pemrograman high-level, multi-paradigm, dan dynamic-typing. Awalnya digunakan di browser, lalu dapat dijalankan di luar browser melalui runtime seperti Node.js yang menggunakan engine JavaScript.

**ECMAScript** adalah standar bahasa yang menjadi acuan implementasi JavaScript. Versi yang disebut dalam materi antara lain ES5 dan ES6.

## 7.2 Variabel dan Tipe Data

Deklarasi variabel yang dibahas:

- `var`
- `let`
- `const`

Materi membandingkan cakupan variabel dan kemampuan untuk mengubah nilai. Dalam praktik, utamakan `const` ketika variabel tidak perlu diberi nilai ulang dan gunakan `let` ketika nilainya memang perlu berubah. Pahami perbedaan scope dan hindari penggunaan `var` pada kode baru kecuali ada kebutuhan khusus.

Tipe data yang disebut:

- `Number`
- `String`
- `Boolean`
- `Function`
- `Object`
- `null`
- `undefined`

Operator `typeof` digunakan untuk memeriksa tipe data dan mengembalikan hasil berupa string.

## 7.3 Operator JavaScript

| Jenis | Operator yang dibahas |
|---|---|
| Aritmatika | `+`, `-`, `*`, `/`, `%`, `**` |
| Logika | `&&`, `||`, `!` |
| Perbandingan | `==`, `!=`, `===`, `!==`, `>`, `<`, `>=`, `<=` |
| Penugasan | `=`, `+=`, `-=`, `*=`, `/=`, `%=`, `**=` |

Perhatikan perbandingan `==` dan `===`. Keduanya tidak sama dalam hal pemeriksaan tipe data. Untuk menghindari konversi tipe yang tidak diinginkan, praktik umum adalah mengutamakan perbandingan ketat (`===` dan `!==`).

## 7.4 Condition dan Looping

### Percabangan

- `if`, `else if`, `else`: menjalankan blok berdasarkan kondisi.
- `switch`, `case`, `default`: memilih satu jalur berdasarkan nilai, gunakan `break` bila tidak ingin jatuh ke case berikutnya.
- Ternary: `kondisi ? nilaiJikaBenar : nilaiJikaSalah`.
- Short-circuit: menggunakan `&&` dan `||` untuk evaluasi logika singkat.

### Perulangan

- `for`: perulangan dengan inisialisasi, kondisi, dan update.
- `while`: berjalan selama kondisi benar.
- `do...while`: menjalankan blok setidaknya satu kali sebelum memeriksa kondisi.

## 7.5 Function

Function adalah blok kode yang dapat dipanggil kembali agar program lebih modular.

Tiga bentuk yang dibahas:

```js
// Function Declaration
function doStuff() {
  // isi fungsi
}

// Function Expression
const doOtherStuff = function () {
  // isi fungsi
};

// Arrow Function
const calculate = () => {
  // isi fungsi
};
```

## 7.6 Synchronous dan Asynchronous

- **Synchronous**: instruksi dijalankan satu per satu sesuai urutan alur eksekusi.
- **Asynchronous**: proses yang membutuhkan waktu dapat berjalan tanpa menahan seluruh alur program sampai proses tersebut selesai. Hasil diterima ketika proses selesai.

Asynchronous programming umum digunakan untuk request API, timer, dan operasi lain yang tidak langsung selesai.

## 7.7 Callback

Callback adalah fungsi yang diberikan sebagai argumen ke fungsi lain agar dijalankan ketika proses tertentu selesai. Dalam pola asynchronous, callback dapat digunakan untuk menangani hasil.

## 7.8 Promise

Promise merepresentasikan hasil proses asynchronous yang belum tentu tersedia saat Promise dibuat.

Tiga status utama:

- `pending`: masih menunggu.
- `fulfilled`: berhasil, biasanya melalui `resolve(value)`.
- `rejected`: gagal, biasanya melalui `reject(error)`.

Status settled berarti Promise sudah tidak pending, baik fulfilled maupun rejected.

Penanganan hasil dapat menggunakan:

```js
somePromise
  .then((result) => {
    // proses hasil yang berhasil
  })
  .catch((error) => {
    // menangani error
  });
```

## 7.9 async/await dan error handling

- `async` menandai fungsi asynchronous.
- `await` menunggu Promise selesai di dalam fungsi async.
- `try` memuat proses yang dapat menghasilkan error.
- `catch` menangkap error.
- `finally` dijalankan setelah try/catch, baik sukses maupun gagal.

Contoh:

```js
async function loadData() {
  try {
    const response = await fetch('/api/data');
    if (!response.ok) {
      throw new Error('Gagal mengambil data');
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(error.message);
    throw error;
  } finally {
    console.log('Proses selesai');
  }
}
```

---

# 8. FRONTEND DEVELOPMENT DENGAN REACT

## 8.1 Apa itu React?

React adalah JavaScript library untuk membangun antarmuka pengguna yang dinamis dan interaktif dengan pendekatan component-based dan state-driven. Catatan modul menyebut React dikembangkan oleh Facebook dan pertama kali dirilis pada 2013.

### Virtual DOM

Virtual DOM adalah representasi DOM dalam memori. Ketika state atau data berubah, React menghitung perubahan tampilan dan menerapkan perubahan yang diperlukan ke DOM aktual.

Perlu dipahami: **re-render tidak berarti seluruh DOM dibuat ulang**. Komponen dapat dijalankan kembali, tetapi perubahan DOM yang diterapkan dapat terbatas pada bagian yang berubah.

### JSX

JSX adalah ekstensi sintaks JavaScript yang digunakan untuk mendeskripsikan tampilan. JSX terlihat seperti HTML, tetapi dikompilasi menjadi ekspresi JavaScript.

Karakter JSX:

1. Ekspresif dan mudah dibaca.
2. Dapat menyisipkan ekspresi JavaScript dengan `{}`.
3. Deklaratif, yaitu menjelaskan seperti apa UI yang ingin ditampilkan.

### Component

Component adalah unit pembangun UI yang dapat digunakan ulang. Contohnya Header, Navbar, ProductCard, Button, Form, dan Footer.

## 8.2 Props dan State

| Props | State |
|---|---|
| Data diteruskan dari komponen parent ke child | Data yang dikelola oleh komponen atau sistem state |
| Read-only bagi komponen penerima | Dapat berubah melalui mekanisme setter/reducer |
| Menyampaikan konfigurasi atau data | Menyimpan kondisi yang memengaruhi tampilan |

Jangan memutasi props secara langsung. Perubahan data yang memengaruhi tampilan harus dilakukan melalui state atau mekanisme state management yang sesuai.

## 8.3 Event Handling

Event Handling menangani interaksi pengguna, misalnya klik, input, submit form, hover, dan keyboard.

Event React yang dibahas:

- `onClick`
- `onChange`
- `onMouseOver`
- `onMouseOut`
- `onKeyDown`
- `onKeyUp`
- `onSubmit`

Gunakan event handler untuk merespons tindakan pengguna. Contohnya ketika tombol tambah ditekan, handler dapat memanggil dispatch atau setter yang sesuai.

## 8.4 Component Lifecycle

Tiga fase lifecycle:

1. **Mounting**: komponen dipasang ke DOM.
2. **Updating**: komponen diperbarui akibat perubahan props atau state.
3. **Unmounting**: komponen dilepas dari DOM.

Padanan yang dibahas dalam materi:

| Lifecycle Class Component | Padanan pada Function Component |
|---|---|
| `componentDidMount()` | `useEffect(() => {...}, [])` |
| `componentDidUpdate()` | `useEffect(() => {...}, [deps])` |
| `componentWillUnmount()` | Cleanup function yang dikembalikan dari `useEffect` |

## 8.5 Rules of Hooks dan Render

Hooks hanya dipanggil:

1. Pada level teratas function component.
2. Pada level teratas custom Hook.
3. Tidak di dalam kondisi, loop, atau nested function.

Mengapa? React mengandalkan urutan pemanggilan Hook untuk mengaitkan state dengan komponen. Jika urutannya berubah antar-render, state dapat tertukar.

Conditional dan looping boleh digunakan dalam JSX, misalnya:

```jsx
{stock > 0 ? <span>Available</span> : <span>Out of stock</span>}

{products.length > 0 && <ProductList />}

{products.map((product) => (
  <ProductCard key={product.id} product={product} />
))}
```

Catatan: ekspresi `length && ...` dapat menampilkan angka `0` saat array kosong. Jika ingin memastikan tidak muncul angka 0, gunakan `products.length > 0 && ...`.

Jangan memanggil `setState` langsung ketika render berlangsung dan jangan melakukan fetch atau manipulasi DOM sebagai side effect saat render.

### Render sebagai pure function

Props, state, dan context yang sama seharusnya menghasilkan output UI yang sama tanpa mengubah hal lain di luar komponen. Strict Mode pada development dapat menjalankan render atau siklus effect tambahan untuk membantu menemukan masalah purity dan cleanup.

## 8.6 Peta Hooks: kebutuhan dan pilihan

Hooks diperkenalkan pada React 16.8. Hooks memungkinkan function component menggunakan state, lifecycle, dan fitur React lainnya tanpa perlu menulis class component.

| Kebutuhan | Hook atau pendekatan |
|---|---|
| Data yang mengubah tampilan | `useState` |
| State kompleks dan banyak transisi | `useReducer` |
| Menyimpan nilai tanpa render ulang atau akses DOM | `useRef` |
| Sinkronisasi dengan sistem luar | `useEffect` |
| Mengukur atau mengubah layout sebelum paint | `useLayoutEffect` |
| Menghindari perhitungan mahal yang berulang | `useMemo` |
| Menjaga referensi fungsi | `useCallback` |
| Membagikan data ke banyak level | `useContext` |
| Update yang tidak mendesak | `useTransition`, `useDeferredValue` |
| Berlangganan external store | `useSyncExternalStore` |
| ID unik | `useId` |
| Menggunakan ulang logic | Custom Hook |

Aturan umum:

- Utamakan event handler untuk respons tindakan pengguna.
- Gunakan Effect untuk sinkronisasi dengan sistem eksternal.
- Jangan simpan derived state jika nilainya dapat dihitung dari props atau state lain.
- Lakukan optimasi setelah ada alasan atau masalah performa yang terukur.

## 8.7 useState

`useState` digunakan untuk state lokal yang memengaruhi UI.

Konsep penting:

- State adalah snapshot pada render yang sedang berjalan. Setter meminta React melakukan render berikutnya.
- Gunakan functional updater jika nilai baru bergantung pada nilai lama.
- Jangan memutasi object atau array. Buat nilai baru melalui spread, `map`, `filter`, atau metode lain yang menghasilkan salinan.
- Lazy initial state dapat digunakan jika inisialisasi mahal atau perlu membaca nilai awal dari penyimpanan.
- Jangan menyimpan derived state yang bisa dihitung pada saat render.
- Gunakan `key` untuk mengatur reset state ketika identitas komponen berubah.

Contoh updater:

```jsx
setCount((currentCount) => currentCount + 1);
```

## 8.8 useReducer

`useReducer` mengelola state yang lebih kompleks melalui reducer dengan bentuk umum:

`(state, action) => newState`

Reducer harus pure function. Logika bisnis ditempatkan berdasarkan tipe action, misalnya:

- `ADD`
- `REMOVE`
- `SET_QTY`
- `CLEAR`

Kelebihan:

- Aturan perubahan state terkumpul di satu tempat.
- Lebih mudah diuji.
- Setiap perubahan dapat ditelusuri sebagai action.
- Cocok untuk state yang memiliki banyak transisi.

Jangan gunakan reducer untuk state sangat sederhana seperti satu toggle atau satu input jika `useState` sudah cukup.

## 8.9 useRef

`useRef` menyimpan nilai yang bertahan antar-render tanpa memicu render ulang saat `current` berubah.

Kegunaan:

- Mengakses elemen DOM, misalnya fokus ke input.
- Menyimpan timer ID.
- Menyimpan nilai sebelumnya.
- Menyimpan data internal yang tidak ditampilkan langsung pada UI.

Jika suatu nilai harus terlihat pada UI, gunakan state. Ubah `ref.current` dalam event handler atau Effect, bukan saat render.

| useState | useRef |
|---|---|
| Perubahan nilai memicu render ulang | Perubahan `current` tidak memicu render ulang |
| Untuk data yang memengaruhi UI | Untuk nilai internal atau referensi DOM |

## 8.10 useEffect

`useEffect` digunakan untuk menghubungkan komponen dengan sistem eksternal, misalnya event browser, timer, socket, atau proses tertentu yang memang perlu disinkronkan dengan lifecycle komponen.

```jsx
useEffect(() => {
  // setup
  return () => {
    // cleanup
  };
}, [dependencies]);
```

| Dependency | Perilaku |
|---|---|
| Tidak menuliskan dependency array | Effect berjalan setelah setiap commit |
| `[]` | Effect berjalan saat mount dan cleanup saat unmount |
| `[a, b]` | Berjalan saat mount dan ketika a atau b berubah |

Jangan memakai Effect untuk:

- Menghitung data turunan yang bisa dihitung saat render.
- Menangani klik atau submit yang seharusnya ditangani event handler.
- POST data sebagai respons langsung terhadap aksi pengguna.
- Mengatur ulang state karena prop berubah jika perubahan identitas dengan `key` dapat menyelesaikan masalah.

Pertanyaan pemeriksaan: apakah proses terjadi karena komponen tampil atau dependency berubah, atau karena pengguna melakukan sesuatu? Yang pertama mungkin membutuhkan Effect, sedangkan yang kedua biasanya event handler.

### Infinite loop dan race condition

Penyebab umum infinite loop:

1. Setter dipanggil langsung dalam body komponen.
2. Effect tanpa dependency array mengubah state.
3. Dependency berupa object, array, atau function baru di setiap render.
4. Effect mengubah state yang menjadi dependency-nya.
5. Function dependency berubah pada setiap render.

Dependency harus mencerminkan nilai reaktif yang digunakan. Jangan mengosongkan dependency array hanya untuk menghentikan loop.

Race condition pada fetch dapat ditangani dengan `AbortController` dan cleanup yang memanggil `abort()`.

## 8.11 Hooks lain

- **`useLayoutEffect`**: berjalan setelah perubahan DOM tetapi sebelum browser paint; cocok untuk pengukuran layout tertentu.
- **`useId`**: menghasilkan ID unik yang aman untuk kebutuhan seperti hubungan label dan input. Jangan digunakan sebagai key list.
- **`useImperativeHandle`**: mengatur method terbatas yang dapat diekspos ke parent melalui ref.
- **`useSyncExternalStore`**: berlangganan external store.
- Catatan modul juga menyebut beberapa API React 19 seperti `use`, `useActionState`, `useOptimistic`, dan `useFormStatus`. Penggunaan perlu disesuaikan dengan versi React proyek.

## 8.12 Optimasi React

| Tool | Kegunaan |
|---|---|
| `memo` | Mencegah render ulang child tertentu ketika props tidak berubah |
| `useMemo` | Menyimpan hasil perhitungan agar tidak dihitung ulang tanpa kebutuhan |
| `useCallback` | Menjaga referensi fungsi agar stabil |

Pertimbangkan optimasi jika ada list panjang, child berat, atau referensi object/function menyebabkan render ulang yang tidak perlu. Jangan menambahkan optimasi hanya sebagai kebiasaan.

Alternatif sederhana:

- Pindahkan state lebih dekat ke komponen yang menggunakannya.
- Pisahkan state agar perubahan kecil tidak memengaruhi banyak komponen.
- Gunakan children untuk menghindari perhitungan ulang bagian yang tidak perlu.

## 8.13 useContext

`useContext` membagikan nilai lintas beberapa tingkat komponen tanpa meneruskan props satu per satu.

Cocok untuk tema, bahasa, atau informasi user login. Perlu diperhatikan bahwa consumer dapat render ulang ketika value context berubah.

Pendekatan yang dicatat:

1. Stabilkan value dengan `useMemo` bila memang diperlukan.
2. Pisahkan context state dan dispatch.
3. Pecah context berdasarkan domain.

Pemilihan alat menurut kebutuhan:

| Kondisi | Pilihan |
|---|---|
| Nilai jarang berubah | Context |
| UI state sedang pada satu domain | Context + useReducer |
| Update sering dan banyak consumer | Redux Toolkit atau Zustand dapat dipertimbangkan |
| Data dari server | RTK Query atau TanStack Query dapat dipertimbangkan |

## 8.14 useTransition dan useDeferredValue

Keduanya membantu memisahkan update mendesak dan tidak mendesak, contohnya input pencarian harus tetap responsif meski hasil pencarian menampilkan list besar.

- `useDeferredValue`: menunda pembaruan sebuah nilai.
- `useTransition`: menandai pembaruan state sebagai transition dan menyediakan status `isPending`.

Keduanya mengatur prioritas rendering, bukan mengurangi seluruh beban kerja. `useTransition` menyediakan status `isPending`. Berbeda dari debounce, yang menunda kapan update atau request dimulai dan dapat membantu mengurangi request jaringan.

## 8.15 Custom Hooks

Custom Hook adalah fungsi reusable yang namanya diawali `use` dan digunakan untuk berbagi logic antar komponen, bukan otomatis berbagi satu state global.

Contoh pada materi:

- `useDebounce`
- `useLocalStorage`
- `useClickOutside`

## 8.16 Form di React

| Controlled Form | Uncontrolled Form |
|---|---|
| Nilai input dikontrol oleh state React | Nilai input dikelola DOM dan diambil saat dibutuhkan |
| Umumnya memakai `useState` | Dapat memakai `FormData` atau `useRef` |
| Cocok untuk validasi real-time dan format otomatis | Cocok untuk form sederhana yang dibaca ketika submit |

Untuk form besar (catatan materi memberi contoh lebih dari 5 field), validasi lintas field, atau array dinamis, materi menyebut React Hook Form dan Zod sebagai opsi.

## 8.17 Empat jenis state aplikasi

| Jenis | Contoh | Pendekatan |
|---|---|---|
| **Server State** | Menu, detail produk, riwayat order | RTK Query atau TanStack Query |
| **URL State** | Filter kategori, kata pencarian, halaman | React Router `useSearchParams` |
| **Client/UI State** | Keranjang, drawer, tema | `useState`, `useReducer`, Context, atau state tool lain |
| **Form State** | Input alamat dan status submit | FormData, `useActionState`, React Hook Form |

Catatan modul implementasi UI juga menekankan optimasi gambar karena file gambar yang besar dapat memperlambat loading. Gunakan ukuran dan format file yang wajar, serta atribut pendukung seperti `alt`. Materi menyebut angka sekitar 70% waktu loading dapat berkaitan dengan gambar yang belum dioptimalkan; angka ini dicatat sebagai klaim pada materi, bukan tolok ukur universal untuk setiap website.

## 8.18 Ketahanan UI dan Debugging

### Code Splitting

`lazy()` dan `Suspense` dapat digunakan untuk memuat bagian aplikasi sesuai kebutuhan.

### Error Boundary

Error Boundary menangkap error rendering pada bagian UI tertentu. Catatan materi menyarankan penggunaan boundary secara granular per bagian, bukan hanya satu pembungkus di level paling luar.

### Debugging cepat

| Gejala | Hal yang diperiksa |
|---|---|
| Komponen render lagi | Perubahan state, props, context, atau parent |
| Effect loop | Apakah Effect mengubah dependency-nya? Apakah object/function dibuat ulang? |
| Effect berjalan dua kali di development | Perilaku Strict Mode dan cleanup |
| State hilang | Perubahan type, posisi komponen, atau key |
| State berpindah ke item lain | Key list tidak stabil, misalnya memakai index ketika urutan berubah |
| UI tidak berubah | Apakah state diganti atau justru dimutasi? |
| Angka 0 muncul | Pemeriksaan `length && ...` |

---

# 9. ROUTING, API, BACKEND INTEGRATION, AUTHENTICATION, DAN REDUX TOOLKIT

## 9.1 React Router dan SPA

Single Page Application (SPA) memungkinkan pengguna berpindah tampilan tanpa memuat ulang seluruh dokumen. React Router mengatur pemetaan URL ke halaman atau komponen.

Langkah dasar:

1. Install React Router sesuai versi yang dipakai proyek.
2. Setup router.
3. Daftarkan path dan komponen halaman.
4. Gunakan `Link` untuk navigasi tanpa reload penuh.

### Jenis routing

- **Dynamic Routing**: URL berisi parameter seperti `/products/:id` atau `/products/:slug`.
- **Private Routing**: halaman hanya tersedia untuk pengguna yang sudah terautentikasi.
- **Nested Routing**: rute anak berada di dalam kerangka rute induk.

## 9.2 Testing di React

Tujuan testing adalah memastikan komponen dan alur aplikasi berjalan sesuai ekspektasi.

| Jenis | Tool yang disebut | Fokus |
|---|---|---|
| Component testing | Jest, React Testing Library | Memastikan elemen tampil dan merespons interaksi pengguna |
| End-to-End testing | Cypress, Selenium | Menguji alur aplikasi dari awal sampai akhir |

Contoh skenario: membuka form login, mengisi email dan password, mengirim form, lalu memastikan aplikasi menampilkan hasil yang sesuai.

## 9.3 Integrasi React dengan Backend

Frontend React mengelola UI dan mengirim/menerima data melalui API. Backend Express.js menyediakan endpoint dan berkomunikasi dengan database.

Alur umum:

```text
React Frontend
     |
     | HTTP Request melalui Axios atau Fetch
     v
Express.js Backend / API
     |
     v
Database
     |
     v
HTTP Response kembali ke React
```

### CORS

CORS (Cross-Origin Resource Sharing) adalah mekanisme keamanan browser yang mengatur apakah request lintas origin diizinkan.

Origin terdiri dari kombinasi protokol, domain, dan port. Karena itu, frontend dan backend yang menggunakan port berbeda dapat dianggap berbeda origin.

Backend perlu mengatur CORS sesuai origin frontend. Jika menggunakan credential/cookie, konfigurasi backend dan frontend harus saling sesuai. Jangan menganggap semua origin aman untuk diizinkan.

### Axios

Axios adalah library HTTP request yang dapat digunakan untuk mengambil atau mengirim data. Materi menyebut kelebihannya seperti sintaks yang ringkas, interceptor, dan penanganan timeout.

Contoh penggunaan konseptual:

```js
const response = await axios.get('/products');
const products = response.data;
```

Tambahkan penanganan loading dan error pada UI agar pengguna mengetahui status request.

## 9.4 Authentication dan Authorization

- **Authentication**: memeriksa identitas pengguna, misalnya melalui login.
- **Authorization**: menentukan apakah pengguna memiliki izin untuk melakukan tindakan atau mengakses data tertentu.

### Pola JWT dan Private Route pada materi React

1. Frontend mengirim data login/register ke endpoint backend.
2. Backend memvalidasi data dan memberikan token sesuai implementasi.
3. Frontend menyimpan token sesuai pola yang digunakan dalam materi atau spesifikasi proyek.
4. Frontend mengirim token melalui header `Authorization: Bearer <token>` ketika diperlukan.
5. PrivateRoute melindungi halaman frontend.
6. Backend memvalidasi token melalui middleware, misalnya `verifyToken`, sebelum melayani endpoint privat.

Catatan sumber React umum menyebut penyimpanan JWT di `localStorage`. Materi latihan Coffee Menu yang lebih rinci menggunakan **HTTP-only cookie**. Dua pendekatan ini berasal dari konteks materi yang berbeda dan tidak boleh dicampur tanpa mengikuti spesifikasi backend yang benar-benar digunakan.

**Penting:** PrivateRoute di frontend hanya mengatur tampilan dan navigasi. Backend tetap wajib memeriksa token dan role pada endpoint yang dilindungi.

## 9.5 Redux dan Redux Toolkit

Redux mengelola state aplikasi secara terpusat dan dapat diprediksi.

### Konsep inti Redux

| Konsep | Fungsi |
|---|---|
| **Store** | Penyimpanan state global aplikasi |
| **Action** | Objek yang menjelaskan peristiwa yang terjadi |
| **Reducer** | Pure function yang menerima state dan action lalu mengembalikan state baru |
| **Middleware** | Kode di antara dispatch action dan reducer untuk proses tambahan seperti async request atau logging |

Pada Redux Toolkit, `configureStore` digunakan untuk membuat store dan `createSlice` digunakan untuk mengelola reducer serta action.

### Redux Toolkit dan createAsyncThunk

`createAsyncThunk` membantu mengelola proses asynchronous seperti request API. Setiap thunk memiliki tiga lifecycle action otomatis:

- `pending`: request sedang berjalan.
- `fulfilled`: request berhasil.
- `rejected`: request gagal.

Alur data:

```text
Component
   -> dispatch(thunk)
   -> createAsyncThunk
   -> pending: slice menandai loading
   -> Axios request ke backend
   -> fulfilled atau rejected
   -> slice memperbarui state
   -> useSelector membaca state
   -> UI diperbarui
```

### State global dan local state

| useState | Redux Toolkit |
|---|---|
| State lokal sebuah komponen | State global aplikasi |
| Cocok untuk input form atau toggle lokal | Cocok untuk data yang dipakai banyak halaman/komponen |
| Perubahan melalui setter | Perubahan melalui action/reducer |
| Tidak membutuhkan store global | Memakai store |

## 9.6 Studi Proyek Coffee Menu

Catatan pembelajaran menggabungkan React Router, Redux Toolkit, createAsyncThunk, Axios, autentikasi, dan CRUD produk melalui studi kasus **Coffee Menu**.

### Stack dan setup yang dicatat

```bash
npm create vite@latest coffee-frontend -- --template react
cd coffee-frontend
npm install
npm install @reduxjs/toolkit react-redux
npm install react-router-dom axios
```

Contoh `.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

Jangan menyimpan secret backend di variabel `VITE_` karena variabel frontend dapat dibaca oleh browser.

### Contoh struktur folder

```text
src/
├── app/store.js
├── services/api.js
├── features/
│   ├── auth/authSlice.js
│   └── products/productSlice.js
├── components/
│   ├── Navbar.jsx
│   ├── AuthForm.jsx
│   ├── ProductForm.jsx
│   └── ProtectedRoute.jsx
├── layouts/RootLayout.jsx
├── pages/
│   ├── Home.jsx
│   ├── Detail.jsx
│   ├── CreateProduct.jsx
│   ├── EditProduct.jsx
│   ├── Login.jsx
│   └── Register.jsx
├── router/index.jsx
├── utils/formatCurrency.js
├── ErrorBoundary.jsx
└── main.jsx
```

### Axios instance dan interceptor

Konfigurasi yang dicatat dalam studi kasus:

- `withCredentials: true` agar cookie dapat dikirim.
- Interceptor response mendeteksi status 401 dan mencoba refresh session satu kali.
- `_retry` mencegah request yang sama diulang tanpa batas.
- Satu promise `refreshing` mencegah banyak refresh berjalan bersamaan.
- Endpoint `/auth/login`, `/auth/register`, `/auth/refresh`, dan `/auth/logout` dikecualikan dari auto-refresh.
- `/auth/me` tidak dikecualikan dalam contoh materi.

### Store

Store menggabungkan reducer, misalnya `auth` dan `products`.

### Auth slice

Thunk yang dicatat:

| Thunk | Method | Endpoint |
|---|---|---|
| `registerUser` | POST | `/auth/register` |
| `loginUser` | POST | `/auth/login` |
| `getCurrentUser` | POST | `/auth/me` |
| `refreshSession` | POST | `/auth/refresh` |
| `logoutUser` | POST | `/auth/logout` |

Contoh state awal:

```js
{
  user: null,
  initialized: false,
  status: 'idle',
  error: null
}
```

Catatan implementasi:

- Jika `getCurrentUser` rejected karena belum login, state dapat ditandai `user = null` dan `initialized = true` karena kondisi belum login merupakan keadaan yang perlu ditangani.
- Pemanggilan `getCurrentUser` dilakukan sekali pada `RootLayout` dalam rancangan materi.
- `condition` dapat digunakan pada thunk untuk menghindari dispatch ganda.
- `rejectWithValue` dapat digunakan untuk mengirim error terstruktur ke action rejected.

### Product slice dan CRUD

| Thunk | Method | Endpoint |
|---|---|---|
| `fetchProducts` | GET | `/products` |
| `fetchProductBySlug` | GET | `/products/:slug` |
| `createProduct` | POST | `/products` |
| `updateProduct` | PUT | `/products/:id` |
| `deleteProduct` | DELETE | `/products/:id` |

Status request dapat dipisah menjadi `listStatus`, `detailStatus`, dan `mutationStatus` agar proses loading satu fitur tidak mengganggu fitur lain.

Contoh perubahan koleksi:

- Create: menambahkan item ke awal array.
- Update: menggunakan `map` dan mengganti item dengan id yang sesuai.
- Delete: menggunakan `filter` untuk menghapus item yang sesuai.

Redux Toolkit memakai Immer sehingga pola penulisan seperti `unshift` pada reducer dapat diproses menjadi update immutable.

### Router dan halaman

Rancangan halaman yang dicatat:

- `/`: Home.
- `/products/:slug`: halaman detail.
- `/products/new`: halaman admin untuk create.
- `/products/:slug/edit`: halaman admin untuk edit.
- `/login`: login.
- `/register`: register.
- `*`: fallback atau redirect.

Komponen penting:

- **RootLayout**: menampilkan Navbar dan Outlet serta menginisialisasi data autentikasi.
- **ProtectedRoute**: memeriksa status inisialisasi, login, dan role.
- **ErrorBoundary**: menangani error route melalui `errorElement`.
- **Navbar**: tautan utama, nama/role, dan logout.
- **AuthForm**: komponen bersama untuk login dan register.
- **Home**: menampilkan daftar produk dan aksi admin.
- **Detail**: menampilkan satu produk.
- **ProductForm**: form create dan update.
- **EditProduct**: mengambil data produk sebelum menampilkan form.
- **formatRupiah**: format angka ke mata uang Rupiah.

### `.unwrap()`

`dispatch(thunk())` mengembalikan action, termasuk ketika request gagal. `.unwrap()` digunakan agar hasil sukses menjadi data dan kegagalan dilempar sebagai error sehingga dapat ditangani melalui `try/catch`.

### Checklist alur uji Coffee Menu

1. Jalankan backend pada port 5000 dan frontend pada port 5173, sesuai contoh materi.
2. Buka aplikasi tanpa login.
3. Periksa proses pengecekan session melalui `/auth/me`.
4. Register dan login.
5. Coba CRUD produk sesuai role.
6. Refresh browser dan periksa apakah session dapat dipulihkan.
7. Logout dan pastikan akses halaman privat ditutup.
8. Pastikan request gagal menampilkan pesan yang sesuai.

### Troubleshooting

| Gejala | Hal yang perlu diperiksa |
|---|---|
| `/auth/me` dipanggil berulang | Bootstrap di RootLayout, `initialized`, `status`, dan `condition` |
| Refresh token berulang | Pengecualian endpoint refresh, `_retry`, dan satu promise refresh |
| Cookie tidak tersimpan | `withCredentials`, CORS `credentials`, origin spesifik, konfigurasi cookie |
| Thunk tidak masuk catch | Apakah `.unwrap()` sudah digunakan? |
| Error validasi tidak tampil | Apakah struktur error per field sudah dibaca dengan benar? |

---

# 10. DATABASE SQL DAN RELASI DATA

Catatan database utama menggunakan PostgreSQL. Prinsip tabel dan relasi dapat diterapkan dengan penyesuaian sintaks jika menggunakan DBMS lain.

## 10.1 Anatomi tabel

| Istilah | Arti |
|---|---|
| **Table** | Kumpulan data terstruktur |
| **Column / Field** | Kolom dengan tipe data tertentu |
| **Record / Row** | Satu baris data |
| **Column Value** | Isi satu sel |
| **Key Field** | Kolom yang berfungsi sebagai kunci |

## 10.2 Primary Key (PK)

Primary Key adalah identitas unik setiap baris data.

Karakteristik yang dibahas:

- Nilai PK harus unik.
- PK digunakan untuk membedakan dan mencari data tertentu.
- PK sering dibuat otomatis oleh DBMS, tetapi dapat pula memakai format khusus jika kebutuhan sistem mengharuskannya.

Contoh sederhana:

| id | nama |
|---|---|
| 1 | Kevin Green |
| 2 | Sarah Green |

Kedua baris tidak boleh memiliki PK sama.

## 10.3 UNIQUE

`UNIQUE` memastikan nilai pada kolom tidak sama. Contohnya email, sehingga satu alamat email tidak dapat digunakan oleh dua record jika aturan sistem menetapkannya unik.

## 10.4 Foreign Key dan Relasi

Foreign Key (FK) adalah kolom pada satu tabel yang merujuk ke key pada tabel lain.

- **Parent table**: tabel yang primary key-nya dirujuk.
- **Child table**: tabel yang memiliki foreign key.

Contoh: tabel `ktp_karyawan` memiliki `id_karyawan` yang merujuk ke `id` dalam tabel `karyawan`.

## 10.5 Relasi One-to-One (1:1)

Satu record di tabel pertama berhubungan dengan paling banyak satu record di tabel kedua.

```sql
CREATE TABLE karyawan (
  id BIGSERIAL PRIMARY KEY,
  nama_karyawan VARCHAR(80) NOT NULL
);

CREATE TABLE ktp_karyawan (
  nik VARCHAR(24) PRIMARY KEY,
  id_karyawan BIGINT UNIQUE,
  FOREIGN KEY (id_karyawan) REFERENCES karyawan(id)
);
```

Kunci relasi 1:1 pada contoh ini adalah gabungan **Foreign Key + UNIQUE**. Tanpa UNIQUE, satu karyawan dapat direferensikan lebih dari satu record pada tabel child.

## 10.6 Composite Primary Key

Composite Primary Key adalah primary key yang terdiri dari lebih dari satu kolom.

```sql
CREATE TABLE order_items (
  order_id INT,
  product_id INT,
  quantity INT NOT NULL,
  price NUMERIC(10, 2) NOT NULL,
  PRIMARY KEY (order_id, product_id)
);
```

Pada contoh tersebut, pasangan `order_id` dan `product_id` harus unik.

## 10.7 Referential Actions: SET DEFAULT

Referential action mengatur tindakan pada child table saat data parent dihapus atau key-nya diperbarui.

| Aksi | Perilaku yang dicatat |
|---|---|
| `ON DELETE SET DEFAULT` | Ketika parent dihapus, FK child diisi nilai DEFAULT |
| `ON UPDATE SET DEFAULT` | Ketika PK parent berubah, FK child diisi nilai DEFAULT |

Nilai default yang dituju tetap harus memenuhi aturan referensi dan constraint tabel.

## 10.8 Tipe data numerik PostgreSQL

| Tipe | Ukuran | Keterangan |
|---|---|---|
| `smallint` | 2 byte | Integer kecil, rentang -32768 sampai 32767 |
| `integer` | 4 byte | Integer umum, rentang sekitar -2,1 miliar sampai +2,1 miliar |
| `bigint` | 8 byte | Integer berukuran besar |
| `decimal` / `numeric` | Variabel | Angka eksak dengan presisi yang dapat ditentukan |
| `real` | 4 byte | Floating point, presisi sekitar 6 digit desimal |
| `double precision` | 8 byte | Floating point, presisi sekitar 15 digit desimal |
| `smallserial` | 2 byte | Auto-increment, hingga 32767 |
| `serial` | 4 byte | Auto-increment, hingga 2147483647 |
| `bigserial` | 8 byte | Auto-increment untuk rentang besar |

### NUMERIC

`NUMERIC(total_digit, digit_desimal)` menentukan jumlah total digit dan jumlah digit di belakang koma.

Contoh: `NUMERIC(15,2)` berarti total 15 digit, 2 digit di belakang koma, sehingga tersedia 13 digit sebelum koma.

### CHECK constraint

`CHECK` membatasi nilai berdasarkan kondisi tertentu.

```sql
CREATE TABLE produk (
  id SERIAL PRIMARY KEY,
  nama_produk VARCHAR(100),
  rating SMALLINT CHECK (rating >= 1 AND rating <= 5)
);
```

## 10.9 Constraint utama

| Constraint | Fungsi |
|---|---|
| `PRIMARY KEY` | Identitas unik tiap baris |
| `UNIQUE` | Mencegah nilai duplikat |
| `NOT NULL` | Mewajibkan kolom memiliki nilai |
| `FOREIGN KEY ... REFERENCES` | Menghubungkan ke key pada tabel lain |
| `CHECK` | Membatasi nilai berdasarkan kondisi |

Saat merancang database, tentukan dahulu entitas dan hubungan antardata, lalu tentukan primary key, foreign key, tipe data, dan constraint.

---

# 11. AGILE, SCRUM, WATERFALL, DAN DOKUMENTASI PROYEK

## 11.1 Waterfall

Waterfall adalah pendekatan pengembangan linier dan berurutan. Satu tahap diselesaikan sebelum tahap berikutnya berjalan.

```text
Requirements -> Design -> Development -> Testing -> Deployment -> Maintenance
```

### Dokumen penting

| Dokumen | Kepanjangan | Fokus |
|---|---|---|
| **SRS** | Software Requirements Specification | Apa yang harus dilakukan sistem |
| **SDD** | Software Design Document | Bagaimana sistem akan dirancang dan dibangun |

Contoh isi:

- SRS fungsional: admin dapat menambah data produk.
- SRS non-fungsional: data pengguna harus diamankan.
- SDD: login memakai endpoint `/api/login`, password di-hash, database memiliki tabel `users`, dan autentikasi menggunakan token sesuai desain.

Urutan ringkas: `Requirements -> SRS -> Design -> SDD -> Coding -> Testing -> Deployment -> Maintenance`.

## 11.2 Agile dan Scrum

**Agile** adalah filosofi atau pendekatan kerja yang menekankan iterasi, adaptasi, kolaborasi, dan feedback.

**Scrum** adalah framework untuk menerapkan kerja iteratif menggunakan sprint yang memiliki batas waktu. Materi menyebut sprint biasanya 1 sampai 4 minggu.

| Aspek | Waterfall | Agile | Scrum |
|---|---|---|---|
| Alur | Linier | Iteratif | Siklus sprint |
| Fleksibilitas | Perubahan relatif sulit setelah tahap berjalan | Terbuka pada perubahan | Perubahan diatur dalam siklus sprint |
| Pengiriman | Umumnya dirilis di akhir | Bertahap | Hasil ditinjau di akhir sprint |
| Dokumentasi | Lebih intensif | Seperlunya | Memakai artefak backlog dan kegiatan sprint |
| Keterlibatan stakeholder | Awal dan akhir | Aktif dan kolaboratif | Memberi feedback saat Sprint Review |

### Contoh penggunaan Agile pada website e-commerce

Pada iterasi awal, tim dapat membangun landing page untuk menampilkan harga dan produk. Tim melakukan riset kebutuhan, membuat mockup/prototype, menguji ke pengguna, memperbaiki UI, lalu melakukan handoff ke developer. Frontend, backend, QA, dan DevOps dapat bekerja secara paralel sesuai kebutuhan.

Pada iterasi berikutnya, tim menambahkan informasi stok. Setelah deployment, feedback dapat mengungkap masalah seperti pilihan pembayaran terbatas atau pembaruan status pesanan yang tidak real-time. Keuntungan iterasi adalah masalah dapat ditemukan lebih awal melalui demo dan feedback, tidak harus menunggu seluruh produk selesai.

## 11.3 Enam fase Scrum dalam catatan pembelajaran

| Fase | Fokus | Hasil utama |
|---|---|---|
| 1. Product Backlog | Daftar kebutuhan, fitur, dan perbaikan | Daftar User Story yang diprioritaskan |
| 2. Sprint Planning | Memilih pekerjaan untuk sprint | Sprint Goal |
| 3. Sprint Backlog | Rincian pekerjaan Sprint 1 | Daftar pekerjaan yang disepakati |
| 4. Development Process | Mengerjakan dan melacak pekerjaan | Progress dari Todo sampai Done |
| 5. Sprint Review | Mendemonstrasikan hasil kepada stakeholder | Feedback terhadap produk |
| 6. Sprint Retrospective | Mengevaluasi pengerjaan dan menyiapkan perbaikan | Pelajaran dan rencana perbaikan sprint berikutnya |

### Fase 1: Product Backlog dan User Story

Product Backlog adalah daftar pekerjaan seperti fitur baru, perbaikan bug, dan kebutuhan sistem. Product Owner mengelola serta memprioritaskan daftar tersebut.

Format User Story:

`Sebagai [peran], saya ingin [aksi], agar [manfaat].`

Contoh:

1. Sebagai pengguna, saya ingin login menggunakan email agar dapat mengakses akun saya.
2. Sebagai pengguna, saya ingin menerima notifikasi pembelian agar tidak lupa menerima produk.
3. Sebagai pengguna, saya ingin membayar dengan COD.

User Story perlu diprioritaskan berdasarkan manfaat, urgensi, risiko, dan pertimbangan bisnis. Tidak semua usulan harus langsung masuk sprint pertama.

### Fase 2: Sprint Planning

Tim menentukan pekerjaan yang dapat diselesaikan dan menyepakati Sprint Goal.

Contoh Sprint Goal:

> Pada sprint ini, pengguna dapat membuat akun dengan email dan password serta menerima informasi terkait order melalui email.

### Fase 3: Sprint Backlog

Contoh daftar pekerjaan Sprint 1:

1. Membuat fitur login dengan email dan password.
2. Membuat UI login dan signup di Figma.
3. Membuat integrasi API untuk login/signup.
4. Membuat integrasi email untuk notifikasi order.
5. Membuat database order dan user.
6. Melakukan testing UI/UX dan pengujian bug.

### Fase 4: Development Process

Pekerjaan dipantau melalui papan kerja, misalnya:

| Kolom | Makna |
|---|---|
| Todo | Belum dikerjakan |
| Doing | Sedang dikerjakan |
| Code Review | Sedang diperiksa kualitas kodenya |
| Testing | Sedang diuji |
| Done | Selesai sesuai kriteria |

Daily Standup dalam contoh materi dilakukan selama sekitar 15 menit dengan tiga pertanyaan:

1. Apa yang sudah dikerjakan kemarin?
2. Apa yang akan dikerjakan hari ini?
3. Apakah ada kendala yang menghambat?

### Fase 5: Sprint Review

Tim memperlihatkan hasil sprint kepada stakeholder untuk memperoleh feedback.

Contoh feedback dari materi:

- Login/signup sudah baik, tetapi stakeholder menyarankan opsi login Google atau Apple ID.
- Email notifikasi kadang tidak diterima, sehingga stakeholder mengusulkan dashboard untuk mengecek order.

### Fase 6: Sprint Retrospective

Tim mengevaluasi proses kerja, mengidentifikasi hal yang berhasil dan yang perlu diperbaiki, lalu menentukan tindak lanjut untuk sprint berikutnya.

Catatan sumber menghubungkan evaluasi Sprint Review dengan keputusan item yang akan dibawa ke sprint berikutnya. Secara konsep, pisahkan evaluasi **hasil produk** pada Sprint Review dan evaluasi **cara kerja tim** pada Retrospective.

## 11.4 Dokumentasi Proyek

Dokumentasi menjelaskan bagaimana aplikasi dibuat, dijalankan, digunakan, dan dikembangkan. Dokumentasi membantu developer lain memahami proyek dan menjaga konsistensi pemeliharaan.

### Jenis dokumentasi

| Jenis | Isi | Contoh |
|---|---|---|
| Dokumentasi Teknis | Struktur dan cara kerja aplikasi | README, Wiki, API Docs |
| Dokumentasi Kode | Catatan di dalam source code | JSDoc, inline comment |
| Dokumentasi API | Endpoint dan cara penggunaannya | Swagger, Postman Collection |
| Dokumentasi Pengguna | Cara memakai aplikasi | User Manual, tutorial |

### Struktur README.md

README merupakan pintu masuk utama repository. Struktur yang dianjurkan:

1. Nama dan deskripsi proyek.
2. Tujuan atau masalah yang diselesaikan.
3. Fitur utama.
4. Teknologi yang digunakan.
5. Prasyarat instalasi.
6. Langkah instalasi dan menjalankan aplikasi.
7. Struktur folder jika diperlukan.
8. Konfigurasi environment variable tanpa membocorkan secret.
9. Endpoint/API atau integrasi jika ada.
10. Cara penggunaan dan contoh request/response.
11. Kontributor.
12. Lisensi jika ditentukan.

Dokumentasi yang baik harus jelas, konsisten, memiliki contoh, diperbarui, dan dapat diikuti oleh developer baru.

---

# 12. GIT DAN GITHUB

## 12.1 Konsep dasar

| Istilah | Makna pada materi |
|---|---|
| **Repository** | Tempat penyimpanan proyek |
| **Branch** | Jalur kerja terpisah untuk menampung perubahan kode |
| `main` / `master` | Branch utama atau default |

Contoh nama branch:

- `feature/login`
- `feature/signup`
- `feature/upload-file`
- `dev`
- `demo`

Branch fitur membantu pekerjaan terpisah dari branch utama.

## 12.2 Alur dasar Git dan GitHub

1. Buat repository di GitHub.
2. Siapkan project di komputer.
3. Inisialisasi Git.
4. Tambahkan file ke staging area.
5. Buat commit.
6. Hubungkan repository lokal dengan remote GitHub.
7. Push ke branch utama.

Contoh perintah:

```bash
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/<username>/<repo>.git
git push -u origin main
```

Membuat branch fitur:

```bash
git checkout -b feature/login
```

Perintah dasar lain yang membantu saat bekerja:

```bash
git status
git branch
git remote -v
git pull origin main
git push origin main
```

## 12.3 Kebiasaan repository yang baik

- Gunakan nama repository yang mewakili proyek.
- Pastikan branch utama berisi versi yang stabil.
- Buat commit dengan pesan yang menjelaskan perubahan.
- Jangan memasukkan file rahasia seperti password, token, atau konfigurasi lokal sensitif.
- Tambahkan README yang menjelaskan proyek.
- Pastikan repository dapat dibuka oleh penilai jika link GitHub diminta.

---

# 13. BRIEFING TUGAS DAN PANDUAN PENGUMPULAN

Bagian ini memisahkan instruksi yang tercatat sebagai tugas pada sumber dari latihan terarah. Jika mentor memberikan instruksi yang lebih spesifik, instruksi mentor menjadi acuan utama.

## 13.1 Ringkasan tugas yang tercatat

| Area | Tugas | Jenis status dalam catatan | Output utama |
|---|---|---|---|
| UX / Design Thinking | Empathize Individual Challenge | Tugas pada sumber | Pengumpulan melalui Airtable; rincian isi perlu dikonfirmasi |
| UX / Design Thinking | HMW latihan Define | Tugas pada sumber | Minimal satu HMW dari satu kasus |
| Figma | Design System & Component | Group Challenge | Text styles, color styles, effect styles, button variants |
| Figma | Prototype & Animation | Individual Challenge | Minimal satu prototype frame-to-frame dengan component dan animasi |
| Git/GitHub | Portfolio / Landing Page | Tugas pada sumber | Link repository GitHub |
| Scrum | Proses Scrum fase 1 sampai 6, tema bebas | Tugas pada sumber | Dokumen enam fase Scrum |
| Web Fundamentals | Profil HTML, landing page, program JS, async simulation | Briefing praktik dari catatan | Website dan program latihan |
| React | Latihan modul 1 sampai 8 | Briefing praktik dari catatan | Aplikasi React dan dokumentasi |
| SQL | Latihan PK/FK/constraint | Latihan tambahan | SQL schema dan pengujian constraint |
| React Advanced | Coffee Menu | Latihan tambahan terarah | Aplikasi React dengan routing, Redux, API, auth, CRUD |

### Catatan tanggal

Catatan materi UI/UX dan Figma mencantumkan tenggat September dan November 2026. Berdasarkan tanggal dokumen ini disusun, **25 November 2026**, tenggat yang tercatat tersebut sudah lewat. Jika tugas belum dikumpulkan, konfirmasikan langsung kepada mentor atau penyelenggara mengenai kebijakan keterlambatan dan versi instruksi terbaru.

## 13.2 Tugas UX: Empathize Individual Challenge

**Jenis:** Individual Challenge (Empathize)  
**Deadline yang tertulis:** Sabtu, 12 September 2026, pukul 17.00 WIB  
**Link pengumpulan:** https://airtable.com/app4h46aVDG927pWW/shrsXofvXxIOlFSzo

Materi hanya mencatat tujuan dan deadline, tidak mencantumkan rincian isi tugas. Karena itu, jangan menganggap struktur pengumpulan tertentu sebagai instruksi resmi sebelum memeriksa Airtable atau bertanya kepada mentor.

Persiapan materi yang relevan:

- Memahami Empathize.
- Mengetahui perbedaan riset kualitatif dan kuantitatif.
- Mengidentifikasi stakeholder dengan UPPS.
- Membuat Empathy Map dari data riset.

## 13.3 Tugas UX: How Might We (Define)

**Jenis:** Latihan menulis HMW  
**Deadline yang tertulis:** Kamis, 17 September 2026, pukul 17.00 WIB  
**Link pengumpulan:** https://airtable.com/app4h46aVDG927pWW/shr0z9EJbqiCYNsbs

Langkah pengerjaan:

1. Pilih satu dari empat problem case yang diberikan mentor/panitia.
2. Baca problem statement pada kasus tersebut.
3. Buat minimal satu pertanyaan HMW.
4. Jika mengerjakan bonus, tulis contoh poor HMW dan good HMW.
5. Kumpulkan melalui link Airtable.

Checklist:

- Berfokus pada pengguna.
- Menjelaskan tujuan, bukan fitur/solusi tertentu.
- Cukup luas untuk memunculkan ide.
- Cukup spesifik untuk tetap memberi arah.
- Diawali "How might we..." atau "Bagaimana kita bisa...".

## 13.4 Tugas Figma 1: Group Challenge Design System & Component

**Modul:** Component & UI Responsive  
**Jenis:** Group Challenge  
**Judul:** Hand's On Time: Design System & Component  
**Deadline yang tertulis:** Jumat, 6 November 2026, pukul 23.59 WIB  
**Tools:** Figma  
**File kerja:** Design File - Design System & Component, dengan link "Click Me^^" pada slide  
**Pengumpulan:** Submit Form dengan link "Click here" pada slide

Catatan sumber menyebut lokasi link terdapat pada slide modul 13 halaman 34, tetapi URL-nya tidak tercantum dalam catatan. Buka slide aslinya untuk menemukan link.

### Ketentuan isi

#### A. Text Style

- 3 kategori, misalnya Display, Heading, Body Text.
- Setiap kategori memiliki 3 ukuran.
- Total minimal 9 text styles.

Contoh penamaan:

```text
Display/Large
Display/Medium
Display/Small
Heading/Large
Heading/Medium
Heading/Small
Body/Large
Body/Medium
Body/Small
```

#### B. Color Style

- 3 tipe warna, misalnya Primary, Secondary, Neutral.
- Setiap tipe mempunyai 5 shade.
- Total minimal 15 color styles.

Contoh penamaan: `Primary/100` sampai `Primary/500`, dan seterusnya.

#### C. Effect Style

- 1 jenis effect, misalnya Shadow atau Blur.
- 3 ukuran: SM, MD, LG.
- Total minimal 3 variasi effect.

Contoh: `Shadow/SM`, `Shadow/MD`, `Shadow/LG`.

#### D. Button Component

- 3 state, misalnya Default, Hover, On Pressed.
- 3 ukuran: SM, MD, LG.
- Total 9 kombinasi dari 3 state x 3 ukuran.

### Saran urutan pengerjaan

1. Bagi pekerjaan kelompok, misalnya anggota bertanggung jawab pada text, color, effect, dan button.
2. Buat Color Style terlebih dahulu.
3. Buat Text Style dengan hierarchy ukuran yang jelas.
4. Buat Effect Style.
5. Bangun button menggunakan Auto Layout untuk mengatur padding dan susunan.
6. Jadikan tombol sebagai Component.
7. Buat Variant untuk kombinasi State dan Size.
8. Periksa nama, struktur, organisasi, dan akses file.

### Checklist pengumpulan

- [ ] Minimal 9 text styles.
- [ ] Minimal 15 color styles.
- [ ] Minimal 3 effect styles.
- [ ] 9 kombinasi button state dan size.
- [ ] Button berupa Component dengan Variant, bukan hanya frame biasa.
- [ ] Penamaan konsisten.
- [ ] File Figma dapat diakses oleh penilai.
- [ ] Submit melalui form yang ditentukan.

## 13.5 Tugas Figma 2: Individual Challenge Prototype & Animation

**Modul:** Figma Library & Animation  
**Jenis:** Individual Challenge  
**Judul:** Hand's On Time: Prototype  
**Deadline yang tertulis:** Selasa, 10 November 2026, pukul 23.59 WIB  
**File kerja:** Design File AnimationCAMP B5  
**Pengumpulan:** Submit Form pada slide

Catatan sumber menyebut link ada pada slide modul 14 halaman 11, tetapi URL tidak tertulis di dokumen catatan. Buka slide asli untuk mendapatkan link.

### Instruksi dan kriteria

- Setiap individu membuat minimal satu prototype.
- Prototype harus frame-to-frame.
- Prototype memuat animation dan component.
- Nama flow memakai format `Nomor Kelompok_Nama`, misalnya `Group 3_Budi`.

| Aspek | Persyaratan |
|---|---|
| Trigger | Contoh On Click atau On Tap |
| Action | Contoh Navigate To menuju frame tujuan |
| Animation | Contoh Move In, Dissolve, atau Smart Animate |
| Direction | Mengatur arah pergerakan |
| Easing/Curve | Contoh Ease Out |
| Duration | Mengatur lama animasi, contoh 300 ms |
| Flow | Flow starting point dengan nama sesuai format |
| Component | Minimal satu component yang memiliki interaksi |
| Frame-to-frame | Minimal dua frame saling terhubung |

### Langkah pengerjaan

1. Buat dua atau tiga frame sederhana, misalnya Login dan Home.
2. Buat satu component interaktif, misalnya tombol dengan variant Default dan Pressed.
3. Buka tab Prototype.
4. Tarik connection node dari hotspot menuju frame tujuan.
5. Atur Trigger, Action, Animation, Direction, Curve, dan Duration.
6. Atur Flow Starting Point dan beri nama sesuai format.
7. Atur device dan preview.
8. Uji seluruh interaksi sebelum submit.

Checklist:

- [ ] Minimal dua frame saling terhubung.
- [ ] Ada minimal satu prototype frame-to-frame.
- [ ] Ada component yang berinteraksi.
- [ ] Trigger dan Action terpasang.
- [ ] Animation, Direction, Curve, dan Duration diatur.
- [ ] Flow starting point memiliki nama sesuai format.
- [ ] Prototype berhasil dijalankan pada Preview.
- [ ] Menggunakan file Figma yang diberikan.

## 13.6 Tugas Git & GitHub: Portfolio / Landing Page

**Tujuan:** membuat repository untuk website portfolio atau landing page dan mengunggah kode ke GitHub.

Instruksi yang tercatat:

1. Buat repository baru untuk website portfolio/landing page.
2. Push code ke GitHub.

Deliverable utama: **link repository GitHub yang berisi kode website**.

Checklist:

- [ ] Buat repository dengan nama jelas, misalnya `portfolio-website`.
- [ ] Buat website di komputer lokal.
- [ ] Jalankan Git init, add, dan commit.
- [ ] Hubungkan repository lokal ke remote GitHub.
- [ ] Push ke branch `main`.
- [ ] Jika diminta atau digunakan dalam alur kelompok, buat branch tambahan seperti `dev` atau `feature/...`.
- [ ] Tambahkan README jika menjadi bagian dari kriteria tugas.

Pastikan link yang dikumpulkan adalah link repository yang diminta, bukan otomatis link website live, kecuali instruksi secara khusus meminta deployment.

## 13.7 Tugas Scrum: Proses Fase 1 sampai 6

**Instruksi yang tercatat:** terapkan proses Scrum fase 1 sampai 6 dengan tema bebas.  
**Batas waktu yang tertulis pada catatan:** 20:45 WIB.  
**Deliverable:** dokumen/catatan berisi enam fase Scrum untuk tema pilihan.

### Template tugas

| Fase | Isi yang dituliskan |
|---|---|
| 1. Product Backlog | Minimal 3 User Story dan alasan prioritas |
| 2. Sprint Planning | Satu Sprint Goal yang jelas |
| 3. Sprint Backlog | Sekitar 5 sampai 6 pekerjaan Sprint 1 |
| 4. Development Process | Papan Todo, Doing, Code Review, Testing, Done dan pembagian pekerjaan |
| 5. Sprint Review | Hasil yang didemonstrasikan dan minimal 2 feedback stakeholder |
| 6. Sprint Retrospective | Evaluasi proses dan rencana perbaikan untuk sprint berikutnya |

Contoh tema: toko online, aplikasi booking, aplikasi kasir cafe, atau sistem absensi.

### Template User Story

`Sebagai [peran], saya ingin [aksi], agar [manfaat].`

### Contoh Sprint Goal

> Pada sprint ini, pengguna dapat membuat akun dan login menggunakan email serta melihat informasi pesanan melalui dashboard.

### Contoh Sprint Backlog

1. Membuat halaman login/register.
2. Membuat UI di Figma.
3. Membuat API autentikasi.
4. Membuat tabel user dan order.
5. Menghubungkan frontend dengan API.
6. Melakukan testing fitur utama.

## 13.8 Briefing Praktik Web Fundamentals

Empat briefing di bawah merupakan panduan praktik yang disusun dari materi empat modul web, bukan keterangan deadline tugas resmi.

### Praktik 1: Halaman Profil dan Form Kontak HTML + Box Model

**Tujuan:** menguasai struktur HTML, tag dasar, list, tabel, form, serta box model.

Langkah:

1. Buat `index.html` dengan struktur HTML5 lengkap.
2. Tambahkan heading, paragraf, garis pemisah, teks penting, gambar dengan alt, dan hyperlink.
3. Buat minimal dua jenis list.
4. Buat tabel dengan header dan data serta minimal satu `colspan` atau `rowspan`.
5. Buat form dengan label, input text/email, radio atau checkbox, select, textarea, dan button.
6. Buat `style.css` eksternal.
7. Atur padding, border, dan margin pada bagian konten.

**Kriteria selesai:** kode valid, halaman tampil melalui browser/Live Server, dan perbedaan padding dengan margin terlihat.

### Praktik 2: Landing Page Responsif dengan CSS dan Bootstrap

**Tujuan:** menerapkan specificity, display, Flexbox, position, media query, dan Bootstrap Grid.

Langkah:

1. Buat navbar atau deretan kartu dengan Flexbox.
2. Terapkan CSS Position, misalnya sticky header atau badge dengan relative/absolute.
3. Tambahkan media query untuk layar kecil.
4. Integrasikan Bootstrap 5 melalui CDN.
5. Gunakan container, row, dan kolom responsif seperti `.col-12 .col-md-4`.
6. Periksa konflik CSS melalui DevTools.

**Kriteria selesai:** tampilan desktop dan mobile rapi, grid berfungsi, tidak ada elemen tumpang tindih, dan specificity dikelola tanpa terlalu mengandalkan `!important`.

### Praktik 3: Program Logika dan Kalkulator dengan JavaScript

**Tujuan:** menguasai variabel, tipe data, operator, percabangan, looping, dan function.

Langkah:

1. Buat file `script.js`.
2. Gunakan `let` dan `const` serta tipe data Number, String, Boolean.
3. Periksa tipe data menggunakan `typeof`.
4. Gunakan operator aritmatika, perbandingan, logika, dan penugasan.
5. Buat percabangan if-else, switch-case, dan ternary.
6. Gunakan for, while, dan do-while.
7. Tulis function declaration, function expression, dan arrow function.

**Kriteria selesai:** tidak ada syntax error dan output sesuai untuk beberapa skenario kondisi.

### Praktik 4: Simulasi Asynchronous dan Error Handling

**Tujuan:** memahami synchronous/asynchronous, callback, Promise, async/await, serta try/catch/finally.

Langkah:

1. Tampilkan perbedaan urutan output synchronous dan asynchronous.
2. Buat fungsi asynchronous dengan callback.
3. Buat Promise yang mempunyai kondisi berhasil dan gagal.
4. Tangani Promise menggunakan `.then()` dan `.catch()`.
5. Buat versi async/await dengan try/catch/finally.
6. Uji kondisi error dan pastikan finally tetap dijalankan.

**Kriteria selesai:** jalur sukses dan gagal dapat diperlihatkan, error tertangani, dan finally berjalan di kedua kondisi.

## 13.9 Briefing Praktik React Modul 1 sampai 8

Panduan berikut merupakan brief latihan yang disusun dari cakupan tiap modul. Spesifikasi instruktur di kelas tetap menjadi acuan jika tersedia.

### Modul 1: React, JSX, dan Component

**Tujuan:** membiasakan diri membuat UI deklaratif dan modular.

1. Buat proyek React baru.
2. Buat halaman profil atau kartu informasi.
3. Tampilkan data menggunakan ekspresi JavaScript di JSX.
4. Pisahkan minimal 2 sampai 3 komponen, misalnya Header, ProfileCard, dan Footer.

**Definition of Done:** aplikasi berjalan tanpa error, JSX digunakan untuk render, dan component dapat dipahami serta digunakan kembali.

### Modul 2: Props, State, Event, Lifecycle, Hooks

**Tujuan:** mengelola data dinamis dan interaksi.

1. Buat counter, to-do list, atau catatan sederhana.
2. Kirim data parent ke child menggunakan props.
3. Gunakan `useState` untuk data yang berubah.
4. Tangani `onClick`, `onChange`, atau `onSubmit`.
5. Gunakan `useEffect` untuk mendemonstrasikan mount, update, dan cleanup.

**Definition of Done:** interaksi memperbarui UI, alur props satu arah, dan side effect dikelola dengan benar.

### Modul 3: Styling, Slicing Figma, dan Optimasi Gambar

**Tujuan:** menerjemahkan desain ke implementasi React.

1. Pilih pendekatan styling seperti CSS tradisional, CSS Modules, Styled Components, Emotion, Inline Styles, atau Tailwind CSS.
2. Analisis layout, warna, font, dan komponen dari Figma.
3. Buat komponen reusable seperti Navbar, Button, dan Card.
4. Terapkan responsivitas mobile dan desktop.
5. Optimalkan ukuran dan format gambar serta sediakan atribut alt.

**Definition of Done:** tampilan mendekati desain acuan, responsif, reusable, dan aset gambar wajar untuk loading.

### Modul 4: React Router dan Testing

**Tujuan:** mengelola navigasi SPA dan pengujian.

1. Setup router dan navigasi menggunakan Link.
2. Buat dynamic routing.
3. Buat nested routing.
4. Buat kerangka private routing.
5. Uji komponen dengan Jest dan React Testing Library.
6. Siapkan skenario end-to-end menggunakan Cypress atau Selenium sesuai arahan.

**Definition of Done:** navigasi bekerja, parameter URL terbaca, dan test suite dapat dijalankan.

### Modul 5: Integrasi React dan Backend

**Tujuan:** menghubungkan React dengan API Express dan database.

1. Pastikan backend dan database berjalan.
2. Pastikan endpoint dapat diakses.
3. Konfigurasikan CORS sesuai origin frontend.
4. Gunakan Axios untuk GET dan request pengiriman data.
5. Tampilkan loading dan error.

**Definition of Done:** data dari backend tampil di React dan data dari form berhasil dikirim melalui API.

### Modul 6: Authentication dan Authorization

**Tujuan:** membatasi akses halaman dan endpoint berdasarkan identitas/izin pengguna.

1. Hubungkan login/register ke endpoint backend.
2. Ikuti mekanisme token atau cookie yang ditentukan backend.
3. Terapkan PrivateRoute untuk halaman privat.
4. Sertakan kredensial atau token pada request sesuai mekanisme autentikasi.
5. Pastikan backend memvalidasi token dan role.

**Definition of Done:** pengguna belum login diarahkan ke halaman login dan pengguna berwenang dapat mengakses resource privat.

### Modul 7: Redux State Management

**Tujuan:** mengelola state global secara terpusat.

1. Buat store.
2. Definisikan action dan reducer.
3. Hubungkan komponen dengan store.
4. Gunakan middleware untuk kebutuhan seperti API request atau logging.

**Definition of Done:** state global dapat dibaca oleh komponen, dan perubahan terjadi melalui action/reducer secara terstruktur.

### Modul 8: Dokumentasi Teknis

**Tujuan:** membuat README yang mudah dipahami.

1. Buat atau perbarui `README.md`.
2. Tambahkan deskripsi proyek.
3. Jelaskan instalasi dan cara menjalankan.
4. Jelaskan fitur dan cara penggunaan.
5. Sertakan API/integrasi bila ada.
6. Tambahkan contoh request/response atau potongan kode yang relevan.
7. Tambahkan informasi lisensi jika ditentukan.

**Definition of Done:** developer baru dapat memahami proyek dan menjalankannya dari petunjuk README.

## 13.10 Latihan Tambahan: Database SQL

Latihan ini ditandai sebagai tambahan dalam catatan sumber, bukan tugas resmi modul.

1. Buat tabel `karyawan` dan `ktp_karyawan` dengan relasi 1:1 menggunakan FK dan UNIQUE.
2. Masukkan `id_karyawan` yang sama dua kali pada child table dan amati penolakan constraint.
3. Buat tabel produk menggunakan `SERIAL PRIMARY KEY`, `NUMERIC(15,2)` untuk harga, dan CHECK rating 1 sampai 5.
4. Buat tabel `order_items` dengan composite PK `(order_id, product_id)`.
5. Pilih tipe data yang sesuai untuk umur, harga, stok, dan ID besar.

**Kriteria selesai:** seluruh CREATE TABLE berhasil, dan data yang melanggar constraint ditolak DBMS.

## 13.11 Latihan Tambahan: React Fondasi dan Hooks (Cafe)

Latihan yang dicatat:

1. Buat `ProductCard` dan daftar produk menggunakan `map` dengan `key` stabil.
2. Buat keranjang menggunakan `useReducer` dengan action ADD, REMOVE, SET_QTY, CLEAR, batas stok, dan quantity minimal 1.
3. Pisahkan `CartStateContext` dan `CartDispatchContext`.
4. Buat `useDebounce` untuk pencarian.
5. Buat Modal dengan `useId`, `useRef`, klik luar, dan tombol Escape.

**Kriteria selesai:** Rules of Hooks dipatuhi, derived state tidak disimpan, dan re-render tidak terjadi tanpa alasan yang diperlukan.

## 13.12 Latihan Tambahan: Coffee Menu dengan Router dan Redux Toolkit

Checklist kerja:

- [ ] Jalankan backend pada port 5000 dan frontend pada port 5173 sesuai contoh materi.
- [ ] Setup Vite dan dependensi.
- [ ] Buat struktur folder.
- [ ] Buat Axios instance dan interceptor.
- [ ] Buat authSlice dan productSlice.
- [ ] Buat router, RootLayout, ProtectedRoute, dan ErrorBoundary.
- [ ] Buat halaman Home, Detail, Create, Edit, Login, dan Register.
- [ ] Uji register/login.
- [ ] Uji operasi CRUD produk.
- [ ] Refresh browser dan periksa pemulihan session.
- [ ] Uji logout.
- [ ] Periksa agar `/auth/me` tidak dipanggil berulang.
- [ ] Pastikan error validasi tampil dengan benar.

---

# 14. ALUR KERJA TERPADU UNTUK MENGERJAKAN SEBUAH PROYEK

Bagian ini menyatukan materi menjadi urutan kerja yang dapat dipakai saat menerima brief proyek.

## Tahap 1: Pahami brief dan ruang lingkup

Sebelum mulai:

1. Baca instruksi tugas sampai selesai.
2. Tandai tujuan, fitur wajib, batasan teknologi, jumlah halaman, ukuran layar, deadline, dan format pengumpulan.
3. Bedakan fitur wajib, fitur opsional, dan ide tambahan.
4. Tanyakan atau catat hal yang belum jelas.
5. Buat daftar deliverable agar tidak ada yang terlupa.

Output tahap ini: ringkasan brief, scope, dan daftar kebutuhan.

## Tahap 2: Pahami pengguna dan masalah

1. Tentukan target user.
2. Lakukan desk research atau riset langsung sesuai kebutuhan.
3. Susun temuan Empathy Map.
4. Buat persona berdasarkan pola hasil riset.
5. Rumuskan problem statement menggunakan Four W's.
6. Buat HMW.
7. Lakukan competitive analysis jika relevan.

Output: research notes, empathy map, persona, problem statement, HMW.

## Tahap 3: Tentukan ide dan prioritas

1. Buat ide menggunakan Brainwriting.
2. Kelompokkan menggunakan Affinity Mapping.
3. Nilai ide dengan Action Priority Matrix.
4. Pilih ide yang memiliki dampak baik dan realistis untuk dikerjakan.
5. Cocokkan dengan Desirability, Feasibility, dan Viability.

Output: ide terpilih dan alasan prioritas.

## Tahap 4: Susun struktur dan alur

1. Buat sitemap atau Information Architecture.
2. Susun task flow untuk jalur utama.
3. Buat flowchart untuk kondisi dan percabangan.
4. Buat wireframe.
5. Gabungkan alur dan layar menjadi wireflow jika diperlukan.

Output: sitemap, user flow, wireframe/wireflow.

## Tahap 5: Buat UI dan Design System

1. Terapkan design principles.
2. Tentukan typography dan hierarchy.
3. Tentukan color palette dan color scheme.
4. Susun style/token.
5. Buat component reusable.
6. Atur Auto Layout, Layout Grid, dan Constraint.
7. Siapkan varian komponen.
8. Periksa responsive layout.

Output: UI design, style guide, component library, design system.

## Tahap 6: Buat dan uji prototype

1. Pilih flow utama yang perlu diuji.
2. Tentukan low-fidelity atau high-fidelity.
3. Hubungkan frame.
4. Atur Trigger, Action, Animation, Easing, Direction, dan Duration.
5. Buat flow starting point.
6. Jalankan preview.
7. Minta pengguna mencoba tugas.
8. Catat kendala dan revisi desain.

Output: prototype dan catatan hasil testing.

## Tahap 7: Siapkan implementasi

1. Lakukan design handoff.
2. Pastikan aset, font, warna, ukuran, dan interaksi terdokumentasi.
3. Tentukan struktur project.
4. Inisialisasi Git repository.
5. Buat backlog dan sprint jika proyek menggunakan Scrum.
6. Pecah desain menjadi komponen atau halaman yang dapat dikerjakan.

Output: project setup, repository, backlog, dan spesifikasi implementasi.

## Tahap 8: Bangun frontend

Untuk latihan dasar:

1. Susun HTML.
2. Terapkan CSS.
3. Tambahkan JavaScript untuk interaksi.
4. Uji responsive layout.

Untuk React:

1. Buat project React.
2. Susun komponen.
3. Alirkan data menggunakan props.
4. Kelola state menggunakan hooks atau state manager yang sesuai.
5. Tambahkan routing.
6. Terapkan styling dan responsive UI.
7. Optimalkan gambar.

Output: UI berjalan di browser.

## Tahap 9: Integrasikan backend dan database

1. Rancang tabel, primary key, foreign key, dan constraint.
2. Pastikan backend menyediakan endpoint.
3. Konfigurasikan CORS.
4. Hubungkan frontend menggunakan Axios atau Fetch.
5. Implementasikan autentikasi dan authorization jika diperlukan.
6. Gunakan Redux Toolkit/createAsyncThunk apabila diperlukan untuk state global dan async flow.
7. Periksa loading, error, success, dan empty state.

Output: aplikasi terhubung dengan data backend.

## Tahap 10: Testing dan perbaikan

Periksa:

- Semua fitur wajib berjalan.
- Form dan validasi bekerja.
- Alur routing benar.
- Endpoint dapat diakses sesuai hak pengguna.
- Request gagal ditangani.
- Tampilan responsif.
- Tidak ada error kritis di console.
- Data tersimpan dan ditampilkan dengan benar.
- Hasil sesuai brief dan desain.

Lakukan perbaikan berdasarkan hasil uji, bukan hanya berdasarkan selera.

## Tahap 11: Dokumentasikan dan kumpulkan

1. Perbarui README.
2. Pastikan repository bersih dari file rahasia.
3. Push kode terbaru ke GitHub.
4. Periksa akses link repository.
5. Lampirkan file atau link desain/prototype jika diminta.
6. Sertakan dokumentasi pengujian jika menjadi deliverable.
7. Pastikan format dan tempat pengumpulan sesuai instruksi.

---

# 15. CHECKLIST KUALITAS DAN DEFINITION OF DONE

Gunakan checklist berikut sebelum menyatakan pekerjaan selesai.

## 15.1 Pemahaman tugas

- [ ] Saya memahami tujuan tugas.
- [ ] Saya mengetahui fitur dan output yang diwajibkan.
- [ ] Saya mengetahui teknologi dan tools yang ditentukan.
- [ ] Saya mengetahui format pengumpulan.
- [ ] Saya membedakan kebutuhan wajib dan fitur tambahan.

## 15.2 Riset dan UX

- [ ] Target pengguna jelas.
- [ ] Temuan berasal dari sumber yang dapat dijelaskan.
- [ ] Empathy Map tidak mengarang kutipan responden.
- [ ] Persona dibangun dari pola data.
- [ ] Problem Statement berfokus pada user.
- [ ] HMW membahas tujuan, bukan solusi spesifik.
- [ ] Prioritas ide disertai alasan.

## 15.3 UI dan Figma

- [ ] Hierarchy informasi jelas.
- [ ] Typography terbaca.
- [ ] Warna konsisten dan memiliki kontras memadai.
- [ ] Spacing dan alignment konsisten.
- [ ] Component reusable digunakan untuk elemen berulang.
- [ ] Penamaan layer, component, dan style jelas.
- [ ] Variant dan property berfungsi sesuai tujuan.
- [ ] Layout tetap baik pada ukuran frame berbeda.
- [ ] Prototype dapat dijalankan.
- [ ] Semua interaksi penting memiliki koneksi yang benar.

## 15.4 Frontend dan React

- [ ] Struktur file dan component jelas.
- [ ] Props digunakan untuk mengirim data antar komponen.
- [ ] State dikelola di tempat yang tepat.
- [ ] Rules of Hooks dipatuhi.
- [ ] Tidak ada mutasi state langsung.
- [ ] Event handler berjalan.
- [ ] Effect memiliki dependency dan cleanup yang benar.
- [ ] List memakai key stabil.
- [ ] Routing bekerja.
- [ ] Loading, error, empty, dan success state diperhatikan.
- [ ] Layout responsif.
- [ ] Tidak ada error runtime kritis.

## 15.5 API, Authentication, dan Database

- [ ] API endpoint sesuai spesifikasi backend.
- [ ] CORS sesuai origin frontend.
- [ ] Data berhasil diambil dan dikirim.
- [ ] Request gagal ditangani.
- [ ] Authentication diuji.
- [ ] Authorization dicek di backend.
- [ ] Primary key dan foreign key tepat.
- [ ] Constraint diuji.
- [ ] Tipe data sesuai kebutuhan.
- [ ] Data tidak hilang saat refresh jika memang harus tersimpan.

## 15.6 Git, Dokumentasi, dan Pengumpulan

- [ ] Kode terbaru sudah di-commit.
- [ ] Push berhasil ke repository yang benar.
- [ ] Tidak ada secret dalam repository.
- [ ] README akurat dan dapat diikuti.
- [ ] Link repository dapat diakses penilai.
- [ ] Link Figma/prototype dapat diakses jika diminta.
- [ ] Screenshot atau bukti uji tersedia jika diminta.
- [ ] Semua file/link dikumpulkan di tempat yang tepat.

---

# 16. GLOSARIUM

| Istilah | Arti singkat |
|---|---|
| UI | Antarmuka yang dilihat dan digunakan pengguna |
| UX | Pengalaman pengguna sepanjang interaksi dengan produk |
| Design Thinking | Pendekatan pemecahan masalah yang berpusat pada manusia |
| Empathize | Tahap memahami pengguna |
| Empathy Map | Peta Says, Thinks, Does, Feels |
| Persona | Representasi fiktif berbasis riset untuk kelompok pengguna |
| Pain Point | Masalah atau hambatan pengguna |
| Problem Statement | Rumusan masalah inti dari sudut pandang pengguna |
| HMW | How Might We, pertanyaan pembuka solusi |
| Brainwriting | Teknik menulis ide sebelum diskusi kelompok |
| Affinity Mapping | Mengelompokkan ide atau temuan yang mirip |
| Action Priority Matrix | Matriks Impact dan Effort untuk prioritas |
| IA | Information Architecture, struktur informasi produk |
| Sitemap | Peta struktur halaman atau informasi |
| Task Flow | Urutan langkah linear untuk menyelesaikan tugas |
| Flowchart | Diagram proses dengan keputusan dan percabangan |
| Wireframe | Kerangka tampilan layar |
| Wireflow | Gabungan wireframe dan flowchart |
| Prototype | Simulasi produk yang dapat dicoba |
| Low-fi / Hi-fi | Prototype dengan detail rendah / tinggi |
| Design Principle | Pedoman dasar untuk menghasilkan desain yang baik |
| Design Guideline | Rekomendasi penerapan prinsip desain |
| Typography | Seni menata huruf dan teks |
| Typeface | Keluarga desain huruf |
| Font | Variasi typeface, misalnya weight dan ukuran |
| Readability | Kenyamanan teks sebagai rangkaian bacaan |
| Legibility | Kemudahan mengenali bentuk huruf |
| Visibility | Kejelasan teks terlihat dari jarak atau kondisi tertentu |
| Color Scheme | Aturan kombinasi warna |
| Hue | Warna murni |
| Tint | Hue ditambah putih |
| Shade | Hue ditambah hitam |
| Tone | Hue ditambah abu-abu |
| Design System | Standar desain terpadu untuk produk |
| Design Token | Nilai desain yang dapat digunakan ulang, misalnya warna dan spacing |
| Component | Elemen UI yang dapat dipakai ulang |
| Main Component | Sumber utama component di Figma |
| Instance | Salinan yang terhubung ke Main Component |
| Variant | Pilihan variasi component |
| Boolean Property | Property true/false |
| Instance Swap | Property untuk mengganti instance elemen |
| Auto Layout | Pengaturan layout otomatis di Figma |
| Constraint | Aturan perilaku objek saat frame berubah ukuran |
| Design Handoff | Penyerahan desain kepada developer |
| HTML | Markup untuk struktur konten web |
| CSS | Bahasa style untuk tampilan web |
| JavaScript | Bahasa pemrograman untuk interaksi dan logika web |
| API | Antarmuka komunikasi antar sistem |
| Client | Pihak yang mengirim request, misalnya browser |
| Server | Pihak yang menerima dan memproses request |
| HTTP Request | Permintaan dari client ke server |
| HTTP Response | Jawaban dari server ke client |
| Flexbox | Sistem layout CSS satu dimensi |
| Media Query | Aturan CSS berdasarkan kondisi layar/media |
| Breakpoint | Titik ukuran layar saat layout berubah |
| React | Library JavaScript untuk membangun UI |
| JSX | Sintaks untuk mendeskripsikan UI di JavaScript |
| Virtual DOM | Representasi DOM dalam memori |
| Component | Unit UI reusable dalam React |
| Props | Data dari parent ke child |
| State | Data yang memengaruhi tampilan dan dikelola aplikasi/komponen |
| Hook | Fungsi React untuk menggunakan fitur seperti state dan effect |
| Lifecycle | Tahap mount, update, dan unmount |
| SPA | Single Page Application |
| Routing | Pemetaan URL ke halaman/komponen |
| CORS | Mekanisme izin request lintas origin |
| Authentication | Proses verifikasi identitas |
| Authorization | Pemeriksaan hak akses |
| JWT | JSON Web Token untuk membawa klaim autentikasi/otorisasi |
| Redux Store | Penyimpanan state global |
| Action | Deskripsi kejadian/perubahan |
| Reducer | Fungsi yang menghasilkan state baru berdasarkan action |
| Middleware | Lapisan proses tambahan sebelum action mencapai reducer |
| createAsyncThunk | Helper Redux Toolkit untuk proses asynchronous |
| SQL | Structured Query Language |
| Primary Key | Kunci utama unik suatu record |
| Foreign Key | Kunci yang merujuk ke tabel lain |
| Composite Primary Key | Primary key dari beberapa kolom |
| Constraint | Aturan yang membatasi nilai atau hubungan data |
| Agile | Pendekatan iteratif dan adaptif |
| Scrum | Framework kerja berbasis sprint |
| Product Backlog | Daftar kebutuhan/pekerjaan produk |
| Sprint Goal | Tujuan utama sprint |
| Sprint Backlog | Pekerjaan yang dipilih untuk sprint |
| Sprint Review | Demonstrasi hasil produk kepada stakeholder |
| Sprint Retrospective | Evaluasi cara kerja tim |
| SRS | Software Requirements Specification |
| SDD | Software Design Document |
| README | Dokumen pengantar dan panduan repository |
| Repository | Tempat penyimpanan proyek yang dilacak Git |
| Branch | Jalur pengembangan terpisah |
| Commit | Rekaman perubahan pada Git |
| Push | Mengirim commit lokal ke remote repository |

---

# 17. CATATAN DAN HAL YANG PERLU DIKONFIRMASI

Bagian ini mempertahankan beberapa batasan dan catatan penting yang muncul pada materi sumber.

1. **Jumlah prinsip desain.** Slide menyebut "10 prinsip", tetapi rangkuman slide yang tersedia memuat 9 prinsip: Contrast, Balance, Emphasis, Proportion, Hierarchy, Rhythm, White Space, Variety, dan Unity. Jangan mengarang prinsip kesepuluh jika tidak ada pada materi.
2. **Detail tugas Empathize.** Catatan hanya menampilkan tujuan, deadline, dan tautan pengumpulan. Rincian isi tugas perlu diperiksa pada Airtable atau dikonfirmasi ke mentor.
3. **Link Figma.** Link file kerja dan form untuk tugas modul 13 dan 14 tidak tertulis sebagai URL dalam catatan. Buka slide modul asli untuk menemukannya.
4. **Deadline.** Deadline UX September 2026 dan Figma November 2026 yang tercatat sudah lewat pada 25 November 2026. Konfirmasikan kebijakan terlambat jika masih perlu mengumpulkan.
5. **React Router versi.** Catatan materi menyebut React Router v7, tetapi contoh kodenya menggunakan `react-router-dom` dan `createBrowserRouter`, yang juga umum dijumpai di versi sebelumnya. Periksa versi paket dan dokumentasi yang diminta instruktur sebelum instalasi.
6. **Method endpoint `/auth/me`.** Studi Coffee Menu mencatat endpoint ini menggunakan POST. Pengambilan informasi user sering dijumpai menggunakan GET, tetapi untuk latihan ikuti kontrak backend yang disediakan.
7. **Keamanan backend.** Catatan menyebut contoh route POST/PUT/DELETE produk perlu diperiksa apakah sudah memasang middleware autentikasi dan role. Jangan mengandalkan PrivateRoute frontend sebagai perlindungan data.
8. **Dua pola penyimpanan autentikasi.** Catatan React umum menyebut JWT di localStorage, sedangkan studi Coffee Menu menggunakan HTTP-only cookie. Pilih berdasarkan implementasi backend dan arahan proyek. Jangan menggabungkan kedua pola secara asal.
9. **Redux dan Router loader.** Studi Coffee Menu memilih Redux untuk data produk dan tidak menggunakan Router loader untuk sumber data yang sama. Hindari mengelola satu data dengan dua mekanisme berbeda tanpa alasan yang jelas.
10. **PostgreSQL numeric.** Catatan memberi contoh `NUMERIC(15,2)` sebagai 13 digit sebelum koma dan dua digit sesudah koma. Pahami ketelitian tipe data dan gunakan tipe eksak untuk nilai uang.
11. **Smallint overflow.** Jika nilai melebihi batas tipe `smallint`, DBMS dapat menolak operasi karena nilai di luar rentang. Uji perilaku langsung pada DBMS yang digunakan.
12. **Review dan Retrospective.** Sprint Review berfokus pada hasil produk dan feedback stakeholder, sedangkan Retrospective mengevaluasi cara kerja tim. Jika template tugas memakai penjelasan materi, ikuti susunan yang diminta instruktur sambil tetap memahami perbedaan fokusnya.
13. **Versi teknologi.** React, React Router, Bootstrap, dan tools lain dapat memiliki perubahan antarversi. Gunakan versi yang sesuai dengan starter project atau instruksi terbaru.

---

## PENUTUP: PRINSIP SAAT MENGERJAKAN TUGAS

1. **Baca brief lebih dulu.** Jangan berasumsi deliverable hanya berupa kode jika tugas juga meminta link repository, file desain, prototype, atau dokumentasi.
2. **Kerjakan sesuai urutan.** Pahami masalah, susun alur, desain, implementasikan, uji, dokumentasikan, lalu kumpulkan.
3. **Jaga konsistensi.** Nama file, komponen, branch, style, warna, dan dokumentasi sebaiknya terstruktur.
4. **Jangan menambahkan fitur di luar scope sebelum fitur wajib selesai.** Pastikan semua kriteria utama terpenuhi.
5. **Uji hasil dari sudut pandang pengguna.** Fitur yang berhasil dikodekan belum tentu mudah digunakan.
6. **Dokumentasikan proses.** Simpan link Figma, catatan testing, screenshot yang diminta, README, dan link repository secara rapi.
7. **Pastikan hasil dapat diperiksa.** Sebelum submit, buka kembali semua link menggunakan akses yang sama seperti penilai.

Dokumen ini dapat digunakan sebagai briefing awal setiap kali menerima tugas. Sesuaikan bagian tugas, deadline, tools, dan kriteria selesai dengan instruksi terbaru dari mentor atau pengajar.
