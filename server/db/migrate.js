import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import pg from 'pg';
import { env } from '../src/config/env.js';

const { Client } = pg;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Mengambil parameter koneksi dasar tanpa membocorkan kredensial ke log.
 */
function getConnectionOptions(overrideDatabase) {
  if (env.databaseUrl) {
    const parsed = new URL(env.databaseUrl);
    if (overrideDatabase) {
      parsed.pathname = `/${overrideDatabase}`;
    }
    return {
      connectionString: parsed.toString(),
      targetDb: overrideDatabase || parsed.pathname.replace(/^\//, '') || 'carelog',
    };
  }
  const dbName = overrideDatabase || env.pgDatabase || 'carelog';
  return {
    host: env.pgHost,
    port: env.pgPort,
    user: env.pgUser,
    password: env.pgPassword,
    database: dbName,
    targetDb: dbName,
  };
}

async function ensureDatabaseExists() {
  const { targetDb, ...connOpts } = getConnectionOptions();
  if (!/^[a-zA-Z0-9_]+$/.test(targetDb)) {
    throw new Error(`Nama database tidak valid: ${targetDb}`);
  }

  const testClient = new Client(connOpts);
  try {
    await testClient.connect();
    await testClient.end();
    console.log(`Database "${targetDb}" sudah tersedia.`);
    return;
  } catch (err) {
    await testClient.end().catch(() => {});
    // Kode 3D000 = invalid_catalog_name (database belum ada)
    if (err.code !== '3D000') {
      throw err;
    }
  }

  // Hubungkan ke database pemeliharaan 'postgres' hanya untuk membuat database target jika belum ada
  const { targetDb: _ignored, ...adminOpts } = getConnectionOptions('postgres');
  const adminClient = new Client(adminOpts);
  try {
    await adminClient.connect();
    const check = await adminClient.query(
      'SELECT 1 FROM pg_database WHERE datname = $1',
      [targetDb]
    );
    if (check.rowCount === 0) {
      await adminClient.query(`CREATE DATABASE "${targetDb}"`);
      console.log(`Database "${targetDb}" berhasil dibuat.`);
    }
  } finally {
    await adminClient.end().catch(() => {});
  }
}

async function runMigrate() {
  try {
    await ensureDatabaseExists();
    const { targetDb, ...connOpts } = getConnectionOptions();
    const client = new Client(connOpts);
    await client.connect();

    try {
      const schemaPath = path.join(__dirname, 'schema.sql');
      const sql = fs.readFileSync(schemaPath, 'utf8');
      await client.query(sql);
      console.log(`Migrasi schema.sql ke database "${targetDb}" selesai.`);
    } finally {
      await client.end().catch(() => {});
    }
  } catch (err) {
    console.error(
      `Gagal menjalankan migrasi (kode: ${err.code || 'UNKNOWN'}): ${err.message}`
    );
    process.exit(1);
  }
}

runMigrate();
