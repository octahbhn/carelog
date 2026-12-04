import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { query } from '../db/pool.js';
import { env } from '../config/env.js';
import { AppError } from '../middleware/errorHandler.js';

function getCookieOptions(maxAgeMs) {
  return {
    httpOnly: true,
    sameSite: 'lax',
    secure: env.nodeEnv === 'production',
    path: '/',
    maxAge: maxAgeMs,
  };
}

function buildTokenPayload(user) {
  return {
    id: Number(user.id),
    username: user.username,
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

export async function login(req, res, next) {
  try {
    const username = typeof req.body?.username === 'string' ? req.body.username.trim() : '';
    const password = typeof req.body?.password === 'string' ? req.body.password : '';

    const errors = {};
    if (!username) errors.username = 'Nama pengguna wajib diisi.';
    if (!password) errors.password = 'Kata sandi wajib diisi.';
    if (Object.keys(errors).length > 0) {
      throw new AppError(422, 'Data login belum lengkap.', errors);
    }

    const result = await query(
      `SELECT id, nama, username, password_hash, role, posyandu
       FROM users
       WHERE username = $1`,
      [username]
    );

    if (result.rowCount === 0) {
      throw new AppError(401, 'Nama pengguna atau kata sandi salah.', {
        credentials: 'Nama pengguna atau kata sandi tidak cocok.',
      });
    }

    const userRow = result.rows[0];
    const match = await bcrypt.compare(password, userRow.password_hash);
    if (!match) {
      throw new AppError(401, 'Nama pengguna atau kata sandi salah.', {
        credentials: 'Nama pengguna atau kata sandi tidak cocok.',
      });
    }

    const payload = buildTokenPayload(userRow);
    const accessToken = signAccessToken(payload);
    const refreshToken = signRefreshToken(payload);

    res.cookie('accessToken', accessToken, getCookieOptions(15 * 60 * 1000));
    res.cookie('refreshToken', refreshToken, getCookieOptions(7 * 24 * 60 * 60 * 1000));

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
      `SELECT id, nama, username, role, posyandu, created_at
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
    return res.json({
      user: {
        id: Number(row.id),
        nama: row.nama,
        username: row.username,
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

    const result = await query(
      `SELECT id, nama, username, role, posyandu
       FROM users
       WHERE id = $1`,
      [decoded.id]
    );

    if (result.rowCount === 0) {
      throw new AppError(401, 'Akun kader tidak ditemukan.', {
        auth: 'Silakan masuk kembali.',
      });
    }

    const payload = buildTokenPayload(result.rows[0]);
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
  const clearOpts = {
    httpOnly: true,
    sameSite: 'lax',
    secure: env.nodeEnv === 'production',
    path: '/',
  };

  res.clearCookie('accessToken', clearOpts);
  res.clearCookie('refreshToken', clearOpts);

  return res.json({
    message: 'Berhasil keluar.',
  });
}
