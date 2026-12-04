import pg from 'pg';
import { env } from '../config/env.js';

const { Pool } = pg;

// Bangun konfigurasi koneksi dari DATABASE_URL jika tersedia, atau fallback ke variabel terpisah
const poolConfig = env.databaseUrl
  ? { connectionString: env.databaseUrl }
  : {
      host: env.pgHost,
      port: env.pgPort,
      user: env.pgUser,
      password: env.pgPassword,
      database: env.pgDatabase,
    };

export const pool = new Pool(poolConfig);

/**
 * Helper query berparameter untuk mencegah SQL injection.
 */
export async function query(text, params = []) {
  return pool.query(text, params);
}
