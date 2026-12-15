import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Pastikan file server/.env selalu terbaca baik saat dijalankan dari root maupun folder server/
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

export const DEV_JWT_ACCESS_SECRET = 'dev-carelog-access-secret-ubah-di-env';
export const DEV_JWT_REFRESH_SECRET = 'dev-carelog-refresh-secret-ubah-di-env';

/**
 * Menyusun konfigurasi environment dan menolak startup production bila secret JWT wajib belum diset.
 */
export function resolveEnv(rawEnv = process.env) {
  const nodeEnv = rawEnv.NODE_ENV || 'development';
  const rawAccess = String(rawEnv.JWT_ACCESS_SECRET || rawEnv.JWT_SECRET || '').trim();
  const rawRefresh = String(rawEnv.JWT_REFRESH_SECRET || '').trim();
  const rawRegistrationCode = String(rawEnv.KADER_REGISTRATION_CODE || '').trim();

  if (nodeEnv === 'production') {
    if (!rawAccess || rawAccess === DEV_JWT_ACCESS_SECRET) {
      throw new Error(
        'Konfigurasi production gagal: JWT_ACCESS_SECRET wajib dikonfigurasi dan tidak boleh memakai secret default development.'
      );
    }
    if (!rawRefresh || rawRefresh === DEV_JWT_REFRESH_SECRET) {
      throw new Error(
        'Konfigurasi production gagal: JWT_REFRESH_SECRET wajib dikonfigurasi dan tidak boleh memakai secret default development.'
      );
    }
    if (!rawRegistrationCode) {
      throw new Error(
        'Konfigurasi production gagal: KADER_REGISTRATION_CODE wajib dikonfigurasi untuk membatasi pendaftaran kader.'
      );
    }
  }

  return {
    port: Number(rawEnv.PORT) || 5000,
    clientOrigin: rawEnv.CLIENT_ORIGIN || 'http://localhost:5173',
    databaseUrl: rawEnv.DATABASE_URL || '',
    pgHost: rawEnv.PGHOST || rawEnv.DB_HOST || 'localhost',
    pgPort: Number(rawEnv.PGPORT || rawEnv.DB_PORT) || 5432,
    pgUser: rawEnv.PGUSER || rawEnv.DB_USER || 'postgres',
    pgPassword: rawEnv.PGPASSWORD || rawEnv.DB_PASSWORD || '',
    pgDatabase: rawEnv.PGDATABASE || rawEnv.DB_NAME || 'carelog',
    jwtAccessSecret: rawAccess || DEV_JWT_ACCESS_SECRET,
    jwtRefreshSecret: rawRefresh || DEV_JWT_REFRESH_SECRET,
    kaderRegistrationCode: rawRegistrationCode,
    nodeEnv,
  };
}

export const env = resolveEnv(process.env);
