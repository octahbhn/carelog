import crypto from 'crypto';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { query } from '../db/pool.js';
import { env } from '../config/env.js';
import { AppError } from '../middleware/errorHandler.js';
import { validasiLoginKader, validasiRegistrasiKader } from '../utils/validasi.js';


function getCookieOptions(maxAgeMs) {
  const isProduction = env.nodeEnv === 'production';

  return {
    httpOnly: true,
    sameSite: isProduction ? 'none' : 'lax',
    secure: isProduction,
    path: '/',
    maxAge: maxAgeMs,
  };
}

function buildTokenPayload(user) {
  return {
    id: Number(user.id),
    username: user.username,
    email: user.email || null,
    nama: user.nama,
    role: user.role,
    posyandu: user.posyandu,
  };
}

function signAccessToken(payload) {
  return jwt.sign(payload, env.jwtAccessSecret, { expiresIn: '15m' });
}

function signRefreshToken(payload) {
  return jwt.sign(payload, env.jwtRefreshSecret, { expiresIn: '7d' });
}

function setAuthCookies(res, payload) {
  const accessToken = signAccessToken(payload);
  const refreshToken = signRefreshToken(payload);
  res.cookie('accessToken', accessToken, getCookieOptions(15 * 60 * 1000));
  res.cookie('refreshToken', refreshToken, getCookieOptions(7 * 24 * 60 * 60 * 1000));
}

function isRegistrationCodeValid(submittedCode, expectedCode) {
  if (!expectedCode || !submittedCode) return false;
  const a = Buffer.from(submittedCode, 'utf8');
  const b = Buffer.from(expectedCode, 'utf8');
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

function generateCompatibleUsername(email) {
  const localPart = String(email.split('@')[0] || 'kader')
    .toLowerCase()
    .replace(/[^a-z0-9._-]/g, '')
    .slice(0, 28);
  const prefix = localPart || 'kader';
  const suffix = crypto.randomBytes(3).toString('hex');
  return `${prefix}_${suffix}`;
}

export async function register(req, res, next) {
  try {
    const expectedCode = String(env.kaderRegistrationCode || '').trim();
    if (!expectedCode) {
      throw new AppError(
        503,
        'Pendaftaran kader belum diaktifkan pada server. Hubungi koordinator Posyandu.',
        {
          kode_registrasi: 'Kode registrasi Posyandu belum dikonfigurasi pada server.',
        }
      );
    }

    const { valid, errors, data } = validasiRegistrasiKader(req.body);
    if (!valid) {
      throw new AppError(422, 'Data pendaftaran akun kader belum valid.', errors);
    }

    if (!isRegistrationCodeValid(data.kode_registrasi, expectedCode)) {
      throw new AppError(403, 'Kode registrasi Posyandu tidak valid.', {
        kode_registrasi:
          'Kode registrasi Posyandu tidak sesuai. Minta kode aktif dari koordinator Posyandu.',
      });
    }

    const existingEmail = await query(
      `SELECT id FROM users WHERE LOWER(email) = $1`,
      [data.email]
    );
    if (existingEmail.rowCount > 0) {
      throw new AppError(409, 'Email sudah terdaftar.', {
        email: 'Email ini sudah digunakan oleh akun kader lain. Silakan masuk.',
      });
    }

    const passwordHash = await bcrypt.hash(data.password, 10);
    const username = generateCompatibleUsername(data.email);

    // Role ditetapkan secara ketat oleh backend sebagai 'kader', mengabaikan input role dari client.
    const insertRes = await query(
      `INSERT INTO users (nama, username, email, password_hash, role, posyandu)
       VALUES ($1, $2, $3, $4, 'kader', $5)
       RETURNING id, nama, username, email, role, posyandu`,
      [data.nama, username, data.email, passwordHash, data.posyandu]
    );

    const payload = buildTokenPayload(insertRes.rows[0]);
    setAuthCookies(res, payload);

    return res.status(201).json({
      message: 'Pendaftaran akun kader berhasil.',
      user: payload,
    });
  } catch (err) {
    return next(err);
  }
}

export async function login(req, res, next) {
  try {
    const { valid, errors, data } = validasiLoginKader(req.body);
    if (!valid) {
      throw new AppError(422, 'Data login belum lengkap atau tidak valid.', errors);
    }

    const result = await query(
      `SELECT id, nama, username, email, password_hash, role, posyandu
       FROM users
       WHERE LOWER(email) = $1`,
      [data.email]
    );

    if (result.rowCount === 0) {
      throw new AppError(401, 'Email atau kata sandi salah.', {
        credentials: 'Email atau kata sandi tidak cocok.',
      });
    }

    const userRow = result.rows[0];
    if (userRow.role !== 'kader') {
      throw new AppError(403, 'Peran akun tidak memiliki izin mengakses fitur ini.', {
        auth: 'Hanya akun kader yang diizinkan masuk.',
      });
    }

    const match = await bcrypt.compare(data.password, userRow.password_hash);
    if (!match) {
      throw new AppError(401, 'Email atau kata sandi salah.', {
        credentials: 'Email atau kata sandi tidak cocok.',
      });
    }

    const payload = buildTokenPayload(userRow);
    setAuthCookies(res, payload);

    return res.json({
      message: 'Berhasil masuk.',
      user: payload,
    });
  } catch (err) {
    return next(err);
  }
}

export async function me(req, res, next) {
  try {
    const result = await query(
      `SELECT id, nama, username, email, role, posyandu, created_at
       FROM users
       WHERE id = $1`,
      [req.user.id]
    );

    if (result.rowCount === 0) {
      throw new AppError(401, 'Akun kader tidak ditemukan.', {
        auth: 'Silakan masuk kembali.',
      });
    }

    const row = result.rows[0];
    if (row.role !== 'kader') {
      throw new AppError(403, 'Peran akun tidak memiliki izin mengakses fitur ini.', {
        auth: 'Peran tidak diizinkan.',
      });
    }

    return res.json({
      user: {
        id: Number(row.id),
        nama: row.nama,
        username: row.username,
        email: row.email || null,
        role: row.role,
        posyandu: row.posyandu,
        created_at: row.created_at,
      },
    });
  } catch (err) {
    return next(err);
  }
}

export async function refresh(req, res, next) {
  try {
    const token = req.cookies?.refreshToken;
    if (!token) {
      throw new AppError(401, 'Refresh token tidak ditemukan.', {
        auth: 'Sesi telah berakhir. Silakan masuk kembali.',
      });
    }

    let decoded;
    try {
      decoded = jwt.verify(token, env.jwtRefreshSecret);
    } catch {
      throw new AppError(401, 'Refresh token tidak valid atau kedaluwarsa.', {
        auth: 'Silakan masuk kembali.',
      });
    }

    if (!decoded?.id) {
      throw new AppError(401, 'Refresh token tidak valid atau kedaluwarsa.', {
        auth: 'Silakan masuk kembali.',
      });
    }

    const result = await query(
      `SELECT id, nama, username, email, role, posyandu
       FROM users
       WHERE id = $1`,
      [decoded.id]
    );

    if (result.rowCount === 0) {
      throw new AppError(401, 'Akun kader tidak ditemukan.', {
        auth: 'Silakan masuk kembali.',
      });
    }

    const userRow = result.rows[0];
    if (userRow.role !== 'kader') {
      throw new AppError(403, 'Peran akun tidak memiliki izin memperbarui sesi.', {
        auth: 'Peran tidak diizinkan.',
      });
    }

    const payload = buildTokenPayload(userRow);
    const newAccessToken = signAccessToken(payload);

    res.cookie('accessToken', newAccessToken, getCookieOptions(15 * 60 * 1000));

    return res.json({
      message: 'Sesi berhasil diperbarui.',
      user: payload,
    });
  } catch (err) {
    return next(err);
  }
}

export async function logout(req, res) {
  
  const isProduction = env.nodeEnv === 'production';

  const clearOpts = {
    httpOnly: true,
    sameSite: isProduction ? 'none' : 'lax',
    secure: isProduction,
    path: '/',
  };

  res.clearCookie('accessToken', clearOpts);
  res.clearCookie('refreshToken', clearOpts);

  return res.json({
    message: 'Berhasil keluar.',
  });
}
