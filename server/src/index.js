import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';

const app = express();
const PORT = process.env.PORT || 5000;
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || 'http://localhost:5173';

// Middleware dasar dengan origin spesifik untuk mendukung cookie autentikasi
app.use(
  cors({
    origin: CLIENT_ORIGIN,
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());

// Endpoint awal Fase 0 untuk memastikan server berjalan
app.get('/', (req, res) => {
  res.json({ message: 'hello' });
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'hello' });
});

app.listen(PORT, () => {
  console.log(`Server CareLog berjalan di http://localhost:${PORT}`);
});
