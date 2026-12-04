import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { env } from './config/env.js';
import authRoutes from './routes/authRoutes.js';
import wargaRoutes from './routes/wargaRoutes.js';
import pemeriksaanRoutes from './routes/pemeriksaanRoutes.js';
import dashboardRoutes from './routes/dashboardRoutes.js';
import logbookRoutes from './routes/logbookRoutes.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';

const app = express();

// CORS dengan origin spesifik dan credentials agar HTTP-only cookie dikirim oleh browser
app.use(
  cors({
    origin: env.clientOrigin,
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());

// Health check
app.get('/', (req, res) => {
  res.json({ message: 'hello' });
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'hello' });
});

// Rute API utama di bawah prefix /api
app.use('/api/auth', authRoutes);
app.use('/api/warga', wargaRoutes);
app.use('/api/pemeriksaan', pemeriksaanRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/logbook', logbookRoutes);

// Middleware 404 dan error terpusat
app.use(notFoundHandler);
app.use(errorHandler);

app.listen(env.port, () => {
  console.log(`Server CareLog berjalan di http://localhost:${env.port}`);
});
