import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

/**
 * Middleware autentikasi: membaca accessToken dari HTTP-only cookie
 * dan memverifikasi tanda tangan JWT sebelum meneruskan ke controller privat.
 */
export function verifyToken(req, res, next) {
  const token = req.cookies?.accessToken;

  if (!token) {
    return res.status(401).json({
      message: 'Akses ditolak. Silakan masuk terlebih dahulu.',
      errors: { auth: 'Token autentikasi tidak ditemukan.' },
    });
  }

  try {
    const decoded = jwt.verify(token, env.jwtAccessSecret);
    if (decoded.role !== 'kader') {
      return res.status(403).json({
        message: 'Peran akun tidak memiliki izin mengakses fitur ini.',
        errors: { auth: 'Peran tidak diizinkan.' },
      });
    }

    req.user = {
      id: decoded.id,
      username: decoded.username,
      email: decoded.email || null,
      nama: decoded.nama,
      role: decoded.role,
      posyandu: decoded.posyandu,
    };
    return next();
  } catch (err) {
    return res.status(401).json({
      message: 'Sesi berakhir atau token tidak valid. Silakan masuk kembali.',
      errors: { auth: 'Token tidak valid atau kedaluwarsa.' },
    });
  }
}
