import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { pool } from '../src/db/pool.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Menjalankan migrasi non-destruktif 001_add_email_to_users.sql di dalam transaksi
 * tanpa menghapus tabel atau merusak data akun/warga/pemeriksaan yang sudah ada.
 */
async function runEmailMigration() {
  const client = await pool.connect();
  try {
    const migrationPath = path.join(
      __dirname,
      'migrations',
      '001_add_email_to_users.sql'
    );
    const sql = fs.readFileSync(migrationPath, 'utf8');

    await client.query('BEGIN');
    await client.query(sql);
    await client.query('COMMIT');

    console.log('Migrasi non-destruktif 001_add_email_to_users.sql berhasil.');
  } catch (err) {
    await client.query('ROLLBACK').catch(() => {});
    console.error(
      `Gagal menjalankan migrasi email (kode: ${err.code || 'UNKNOWN'}): ${err.message}`
    );
    process.exit(1);
  } finally {
    client.release();
    await pool.end();
  }
}

runEmailMigration();
