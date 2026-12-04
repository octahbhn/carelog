import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Pastikan file server/.env selalu terbaca baik saat dijalankan dari root maupun folder server/
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

export const env = {
  port: Number(process.env.PORT) || 5000,
  clientOrigin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
  databaseUrl: process.env.DATABASE_URL || '',
  pgHost: process.env.PGHOST || process.env.DB_HOST || 'localhost',
  pgPort: Number(process.env.PGPORT || process.env.DB_PORT) || 5432,
  pgUser: process.env.PGUSER || process.env.DB_USER || 'postgres',
  pgPassword: process.env.PGPASSWORD || process.env.DB_PASSWORD || '',
  pgDatabase: process.env.PGDATABASE || process.env.DB_NAME || 'carelog',
  jwtAccessSecret:
    process.env.JWT_ACCESS_SECRET ||
    process.env.JWT_SECRET ||
    'dev-carelog-access-secret-ubah-di-env',
  jwtRefreshSecret:
    process.env.JWT_REFRESH_SECRET || 'dev-carelog-refresh-secret-ubah-di-env',
  nodeEnv: process.env.NODE_ENV || 'development',
};
