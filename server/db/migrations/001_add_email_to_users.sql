-- ============================================================================
-- Migrasi 001 (Non-destruktif): Menambahkan kolom email pada tabel users
-- - Kolom email dibuat nullable agar akun lama tetap kompatibel tanpa email palsu.
-- - Akun baru yang memiliki email wajib berformat valid, lowercase, dan unik.
-- - Aman dijalankan ulang (idempoten) tanpa menghapus tabel maupun data existing.
-- ============================================================================

ALTER TABLE users
  ADD COLUMN IF NOT EXISTS email VARCHAR(120);

-- Pastikan tidak ada string kosong pada akun lama bila pernah terisi spasi
UPDATE users
SET email = LOWER(TRIM(email))
WHERE email IS NOT NULL AND email <> LOWER(TRIM(email));

-- Index unik case-insensitive hanya untuk baris yang memiliki email (NULL diperbolehkan untuk akun lama)
CREATE UNIQUE INDEX IF NOT EXISTS idx_users_email_lower
  ON users (LOWER(email))
  WHERE email IS NOT NULL;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'users_email_key'
  ) THEN
    ALTER TABLE users
      ADD CONSTRAINT users_email_key UNIQUE (email);
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'chk_users_email_valid'
  ) THEN
    ALTER TABLE users
      ADD CONSTRAINT chk_users_email_valid CHECK (
        email IS NULL
        OR (
          email = LOWER(email)
          AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
        )
      );
  END IF;
END $$;
