-- ============================================================================
-- Skema Database CareLog — Posyandu RW 03 Kelurahan Made, Surabaya
-- PostgreSQL murni (tanpa ORM), aman dijalankan ulang dengan DROP TABLE IF EXISTS.
-- ============================================================================

-- Hapus tabel dalam urutan terbalik ketergantungan FK agar reset skema tidak gagal
DROP TABLE IF EXISTS pemeriksaan, warga, users CASCADE;

-- ----------------------------------------------------------------------------
-- 1. Tabel users: menyimpan akun Kader Posyandu yang berwenang mencatat data.
-- ----------------------------------------------------------------------------
CREATE TABLE users (
  -- PK unik otomatis untuk setiap akun kader
  id BIGSERIAL PRIMARY KEY,
  nama VARCHAR(80) NOT NULL,
  -- UNIQUE mencegah dua akun kader memakai username yang sama (dipertahankan untuk kompatibilitas akun lama)
  username VARCHAR(40) UNIQUE NOT NULL,
  -- Email unik untuk login dan registrasi kader mandiri; nullable untuk kompatibilitas akun lama tanpa placeholder
  email VARCHAR(120) UNIQUE CHECK (
    email IS NULL
    OR (
      email = LOWER(email)
      AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
    )
  ),
  -- Menyimpan hash bcrypt, bukan password teks biasa
  password_hash TEXT NOT NULL,
  -- CHECK membatasi peran hanya 'kader' sesuai ruang lingkup ketat MVP
  role VARCHAR(10) NOT NULL DEFAULT 'kader' CHECK (role IN ('kader')),
  posyandu VARCHAR(80) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Index unik lowercase untuk mempercepat lookup login email secara case-insensitive
CREATE UNIQUE INDEX idx_users_email_lower
  ON users (LOWER(email))
  WHERE email IS NOT NULL;

-- ----------------------------------------------------------------------------
-- 2. Tabel warga: profil induk warga (disimpan sekali, dipakai ulang setiap bulan).
-- ----------------------------------------------------------------------------
CREATE TABLE warga (
  -- PK unik internal agar referensi relasi stabil meski atribut warga diperbarui
  id BIGSERIAL PRIMARY KEY,
  -- UNIQUE menjaga satu NIK hanya terdaftar sekali; CHECK regex memastikan tepat 16 angka
  nik CHAR(16) UNIQUE NOT NULL CHECK (nik ~ '^[0-9]{16}$'),
  nama VARCHAR(100) NOT NULL,
  -- CHECK membatasi jenis kelamin pada kode standar 'L' (Laki-laki) atau 'P' (Perempuan)
  jenis_kelamin CHAR(1) NOT NULL CHECK (jenis_kelamin IN ('L', 'P')),
  tanggal_lahir DATE NOT NULL,
  -- CHECK menjaga kategori sesuai 4 kelompok sasaran Posyandu RW 03
  kategori VARCHAR(15) NOT NULL CHECK (
    kategori IN ('bayi_balita', 'remaja', 'usia_produktif', 'lansia')
  ),
  alamat TEXT,
  rt SMALLINT,
  rw SMALLINT,
  -- Diisi terutama untuk kategori bayi_balita (nama orang tua/wali)
  nama_wali VARCHAR(100),
  -- FK mencatat kader yang mendaftarkan profil warga
  created_by BIGINT REFERENCES users(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Index pada warga(nama) untuk mempercepat pencarian nama kader di menu Cari Warga
CREATE INDEX idx_warga_nama ON warga (nama);
-- Index pada warga(kategori) untuk mempercepat filter kategori dan rekap per kelompok
CREATE INDEX idx_warga_kategori ON warga (kategori);

-- ----------------------------------------------------------------------------
-- 3. Tabel pemeriksaan: catatan Monthly Logbook yang terhubung ke profil warga.
-- ----------------------------------------------------------------------------
CREATE TABLE pemeriksaan (
  id BIGSERIAL PRIMARY KEY,
  -- FK ke warga dengan ON DELETE RESTRICT agar riwayat pemeriksaan tidak hilang/yatim jika ada upaya hapus warga
  warga_id BIGINT NOT NULL REFERENCES warga(id) ON DELETE RESTRICT,
  -- CHECK memastikan periode bulan hanya angka kalender valid 1..12
  periode_bulan SMALLINT NOT NULL CHECK (periode_bulan BETWEEN 1 AND 12),
  -- CHECK menjaga periode tahun berada pada rentang operasional yang masuk akal
  periode_tahun SMALLINT NOT NULL CHECK (periode_tahun BETWEEN 2020 AND 2100),
  tanggal_periksa DATE NOT NULL,

  -- Tipe NUMERIC dipakai untuk metrik desimal agar presisi (tidak terkena pembulatan float).
  -- CHECK rentang di level SQL menjaga batas kewajaran gabungan seluruh kategori;
  -- batas ketat per kategori ditegakkan di backend (selaras dengan validasi.js).
  bb NUMERIC(5,2) CHECK (bb IS NULL OR (bb >= 2 AND bb <= 200)),
  tb NUMERIC(5,1) CHECK (tb IS NULL OR (tb >= 40 AND tb <= 210)),
  lingkar_kepala NUMERIC(4,1) CHECK (lingkar_kepala IS NULL OR (lingkar_kepala >= 30 AND lingkar_kepala <= 55)),
  lila NUMERIC(4,1) CHECK (lila IS NULL OR (lila >= 8 AND lila <= 50)),
  lingkar_pinggang NUMERIC(5,1) CHECK (lingkar_pinggang IS NULL OR (lingkar_pinggang >= 40 AND lingkar_pinggang <= 180)),
  sistolik SMALLINT CHECK (sistolik IS NULL OR (sistolik >= 60 AND sistolik <= 260)),
  diastolik SMALLINT CHECK (diastolik IS NULL OR (diastolik >= 40 AND diastolik <= 160)),

  -- Kolom khusus bayi/balita
  imunisasi_diberikan BOOLEAN,
  jenis_imunisasi VARCHAR(60),
  catatan TEXT,

  -- FK mencatat kader yang menginput pemeriksaan
  kader_id BIGINT NOT NULL REFERENCES users(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),

  -- UNIQUE (warga_id, periode_bulan, periode_tahun) menegakkan aturan bisnis inti:
  -- satu warga hanya boleh punya satu catatan pemeriksaan per bulan berjalan
  CONSTRAINT uq_pemeriksaan_warga_periode UNIQUE (warga_id, periode_bulan, periode_tahun),

  -- CHECK konsistensi tekanan darah: sistolik harus lebih tinggi dari diastolik jika keduanya diisi
  CONSTRAINT chk_tensi_sistolik_lebih_besar CHECK (
    sistolik IS NULL OR diastolik IS NULL OR sistolik > diastolik
  )
);

-- Index bantu untuk mempercepat query rekap logbook bulanan dan grafik tahunan
CREATE INDEX idx_pemeriksaan_periode ON pemeriksaan (periode_tahun, periode_bulan);
