import { env } from '../config/env.js';

/**
 * Kelas error terstruktur agar controller dapat melempar error HTTP + detail per field.
 */
export class AppError extends Error {
  constructor(statusCode, message, errors = undefined, extra = undefined) {
    super(message);
    this.statusCode = statusCode;
    this.errors = errors;
    this.extra = extra;
  }
}

export function notFoundHandler(req, res) {
  res.status(404).json({
    message: `Endpoint ${req.method} ${req.originalUrl} tidak ditemukan.`,
    errors: { route: 'Rute tidak tersedia.' },
  });
}

// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, next) {
  // Error terstruktur buatan aplikasi (400, 401, 404, 409, 422)
  if (err instanceof AppError) {
    const body = { message: err.message };
    if (err.errors && Object.keys(err.errors).length > 0) {
      body.errors = err.errors;
    }
    if (err.extra && typeof err.extra === 'object') {
      Object.assign(body, err.extra);
    }
    return res.status(err.statusCode).json(body);
  }

  // Body JSON tidak valid dari express.json()
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      message: 'Format JSON pada badan permintaan tidak valid.',
      errors: { body: 'Periksa kembali sintaks JSON yang dikirim.' },
    });
  }

  // Error PostgreSQL umum
  if (err?.code === '23505') {
    const detail = err.constraint || '';
    if (detail.includes('email')) {
      return res.status(409).json({
        message: 'Email sudah terdaftar pada sistem.',
        errors: { email: 'Email ini sudah digunakan oleh akun kader lain.' },
      });
    }
    if (detail.includes('nik')) {
      return res.status(409).json({
        message: 'NIK sudah terdaftar pada sistem.',
        errors: { nik: 'NIK ini sudah dimiliki warga lain.' },
      });
    }
    if (detail.includes('pemeriksaan') || detail.includes('periode')) {
      return res.status(409).json({
        message: 'Warga sudah memiliki catatan pemeriksaan pada bulan dan tahun tersebut.',
        errors: {
          periode: 'Satu warga hanya boleh memiliki satu catatan pemeriksaan per bulan.',
        },
      });
    }
    return res.status(409).json({
      message: 'Data duplikat terdeteksi.',
      errors: { database: 'Data dengan nilai unik tersebut sudah ada.' },
    });
  }

  if (err?.code === '23503') {
    return res.status(400).json({
      message: 'Referensi data terkait tidak ditemukan.',
      errors: { relasi: 'Data induk yang dirujuk tidak valid.' },
    });
  }

  if (err?.code === '23514') {
    return res.status(422).json({
      message: 'Data tidak memenuhi aturan kewajaran atau format database.',
      errors: { database: 'Periksa rentang angka atau pilihan kategori yang dikirim.' },
    });
  }

  if (err?.code === '22P02') {
    return res.status(400).json({
      message: 'Format parameter atau tipe data tidak valid.',
      errors: { param: 'Pastikan ID atau angka dikirim dengan format yang benar.' },
    });
  }

  if (env.nodeEnv !== 'production') {
    console.error('[Unhandled Error]', err);
  }

  return res.status(500).json({
    message: 'Terjadi kesalahan internal pada server.',
    errors: { server: 'Silakan coba lagi beberapa saat lagi.' },
  });
}
