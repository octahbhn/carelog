import { afterEach, beforeEach, describe, it, mock } from 'node:test';
import assert from 'node:assert/strict';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import {
  DEV_JWT_ACCESS_SECRET,
  DEV_JWT_REFRESH_SECRET,
  env,
  resolveEnv,
} from '../src/config/env.js';
import { pool } from '../src/db/pool.js';
import { errorHandler } from '../src/middleware/errorHandler.js';
import { verifyToken } from '../src/middleware/verifyToken.js';
import { login, logout, register } from '../src/controllers/authController.js';

function createMockRes() {
  return {
    statusCode: 200,
    jsonBody: null,
    cookiesSet: [],
    cookiesCleared: [],
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(body) {
      this.jsonBody = body;
      return this;
    },
    cookie(name, value, options) {
      this.cookiesSet.push({ name, value, options });
      return this;
    },
    clearCookie(name, options) {
      this.cookiesCleared.push({ name, options });
      return this;
    },
  };
}

describe('Konfigurasi Secret JWT & Kode Registrasi Production (env.js)', () => {
  it('menolak startup production bila JWT secret default atau KADER_REGISTRATION_CODE belum diset', () => {
    assert.throws(
      () =>
        resolveEnv({
          NODE_ENV: 'production',
          JWT_ACCESS_SECRET: DEV_JWT_ACCESS_SECRET,
          JWT_REFRESH_SECRET: 'refresh-rahasia-prod-2026',
          KADER_REGISTRATION_CODE: 'kode-prod-rahasia',
        }),
      /JWT_ACCESS_SECRET/
    );

    assert.throws(
      () =>
        resolveEnv({
          NODE_ENV: 'production',
          JWT_ACCESS_SECRET: 'access-rahasia-prod-2026',
          JWT_REFRESH_SECRET: DEV_JWT_REFRESH_SECRET,
          KADER_REGISTRATION_CODE: 'kode-prod-rahasia',
        }),
      /JWT_REFRESH_SECRET/
    );

    assert.throws(
      () =>
        resolveEnv({
          NODE_ENV: 'production',
          JWT_ACCESS_SECRET: 'access-rahasia-prod-2026',
          JWT_REFRESH_SECRET: 'refresh-rahasia-prod-2026',
        }),
      /KADER_REGISTRATION_CODE/
    );

    const cfg = resolveEnv({
      NODE_ENV: 'production',
      JWT_ACCESS_SECRET: 'access-rahasia-prod-2026',
      JWT_REFRESH_SECRET: 'refresh-rahasia-prod-2026',
      KADER_REGISTRATION_CODE: 'kode-prod-rahasia',
    });
    assert.equal(cfg.jwtAccessSecret, 'access-rahasia-prod-2026');
    assert.equal(cfg.jwtRefreshSecret, 'refresh-rahasia-prod-2026');
    assert.equal(cfg.kaderRegistrationCode, 'kode-prod-rahasia');
  });
});

describe('Auth Registrasi Mandiri Kader & Login Email', () => {
  let prevRegCode;

  beforeEach(() => {
    prevRegCode = env.kaderRegistrationCode;
    env.kaderRegistrationCode = 'KODE-UJI-RW03';
  });

  afterEach(() => {
    env.kaderRegistrationCode = prevRegCode;
    mock.restoreAll();
  });

  it('registrasi berhasil: hash bcrypt, email lowercase, abaikan role client, role otomatis kader, set HTTP-only cookie', async () => {
    let insertedParams = null;

    mock.method(pool, 'query', async (sql, params) => {
      if (sql.includes('SELECT id FROM users WHERE LOWER(email)')) {
        return { rows: [], rowCount: 0 };
      }
      if (sql.includes('INSERT INTO users')) {
        insertedParams = params;
        return {
          rows: [
            {
              id: 42,
              nama: params[0],
              username: params[1],
              email: params[2],
              role: 'kader',
              posyandu: params[4],
            },
          ],
          rowCount: 1,
        };
      }
      return { rows: [], rowCount: 0 };
    });

    const req = {
      body: {
        nama: 'Siti Aminah',
        email: '  Siti.Aminah@Posyandu.ID  ',
        posyandu: 'Posyandu RW 03 Kel. Made',
        kode_registrasi: 'KODE-UJI-RW03',
        password: 'SandiKuat2026!',
        konfirmasi_password: 'SandiKuat2026!',
        role: 'admin',
      },
    };
    const res = createMockRes();
    let nextErr = null;
    await register(req, res, (err) => {
      nextErr = err;
    });

    assert.equal(nextErr, null);
    assert.equal(res.statusCode, 201);
    assert.equal(res.jsonBody.user.role, 'kader');
    assert.equal(res.jsonBody.user.email, 'siti.aminah@posyandu.id');
    assert.equal(insertedParams[2], 'siti.aminah@posyandu.id');
    assert.notEqual(insertedParams[3], 'SandiKuat2026!');
    assert.equal(await bcrypt.compare('SandiKuat2026!', insertedParams[3]), true);

    assert.equal(res.cookiesSet.length, 2);
    for (const c of res.cookiesSet) {
      assert.equal(c.options.httpOnly, true);
      assert.equal(c.options.sameSite, 'lax');
      const decoded = jwt.decode(c.value);
      assert.equal(decoded.role, 'kader');
      assert.equal(decoded.email, 'siti.aminah@posyandu.id');
    }
  });

  it('menolak registrasi jika email duplikat (HTTP 409) dan menangani constraint 23505', async () => {
    mock.method(pool, 'query', async (sql) => {
      if (sql.includes('SELECT id FROM users WHERE LOWER(email)')) {
        return { rows: [{ id: 10 }], rowCount: 1 };
      }
      return { rows: [], rowCount: 0 };
    });

    const req = {
      body: {
        nama: 'Siti Aminah',
        email: 'siti@posyandu.id',
        posyandu: 'Posyandu RW 03',
        kode_registrasi: 'KODE-UJI-RW03',
        password: 'SandiKuat2026!',
        konfirmasi_password: 'SandiKuat2026!',
      },
    };
    let nextErr = null;
    await register(req, createMockRes(), (err) => {
      nextErr = err;
    });

    assert.equal(nextErr.statusCode, 409);
    assert.match(nextErr.errors.email, /sudah/i);

    const errRes = createMockRes();
    errorHandler(
      { code: '23505', constraint: 'users_email_key' },
      {},
      errRes,
      () => {}
    );
    assert.equal(errRes.statusCode, 409);
    assert.match(errRes.jsonBody.errors.email, /sudah digunakan/i);
  });

  it('menolak registrasi jika kode registrasi Posyandu tidak valid (HTTP 403)', async () => {
    const req = {
      body: {
        nama: 'Siti Aminah',
        email: 'siti@posyandu.id',
        posyandu: 'Posyandu RW 03',
        kode_registrasi: 'KODE-SALAH',
        password: 'SandiKuat2026!',
        konfirmasi_password: 'SandiKuat2026!',
      },
    };
    let nextErr = null;
    await register(req, createMockRes(), (err) => {
      nextErr = err;
    });

    assert.equal(nextErr.statusCode, 403);
    assert.match(nextErr.errors.kode_registrasi, /tidak sesuai/i);
  });

  it('menolak registrasi jika password kurang dari 8 karakter atau konfirmasi tidak cocok (HTTP 422)', async () => {
    let nextErr = null;
    await register(
      {
        body: {
          nama: 'Siti Aminah',
          email: 'siti@posyandu.id',
          posyandu: 'Posyandu RW 03',
          kode_registrasi: 'KODE-UJI-RW03',
          password: '123',
          konfirmasi_password: '456',
        },
      },
      createMockRes(),
      (err) => {
        nextErr = err;
      }
    );

    assert.equal(nextErr.statusCode, 422);
    assert.match(nextErr.errors.password, /minimal 8 karakter/i);
    assert.match(nextErr.errors.konfirmasi_password, /tidak cocok/i);
  });

  it('login berbasis email berhasil dengan bcrypt + set HTTP-only cookies, dan gagal bila sandi salah (401)', async () => {
    const passwordHash = await bcrypt.hash('SandiRahasia99!', 10);

    mock.method(pool, 'query', async () => ({
      rows: [
        {
          id: 5,
          nama: 'Dewi Kartika',
          username: 'dewi.kartika_ab12',
          email: 'dewi@posyandu.id',
          password_hash: passwordHash,
          role: 'kader',
          posyandu: 'Posyandu RW 03 Kel. Made',
        },
      ],
      rowCount: 1,
    }));

    const resOk = createMockRes();
    let errOk = null;
    await login(
      { body: { email: '  DEWI@POSYANDU.ID ', password: 'SandiRahasia99!' } },
      resOk,
      (err) => {
        errOk = err;
      }
    );
    assert.equal(errOk, null);
    assert.equal(resOk.jsonBody.user.email, 'dewi@posyandu.id');
    assert.equal(resOk.jsonBody.user.role, 'kader');
    assert.equal(resOk.cookiesSet.length, 2);
    assert.equal(resOk.cookiesSet[0].name, 'accessToken');
    assert.equal(resOk.cookiesSet[0].options.httpOnly, true);
    assert.equal(resOk.cookiesSet[1].name, 'refreshToken');
    assert.equal(resOk.cookiesSet[1].options.httpOnly, true);

    let errFail = null;
    await login(
      { body: { email: 'dewi@posyandu.id', password: 'PasswordSalah' } },
      createMockRes(),
      (err) => {
        errFail = err;
      }
    );
    assert.equal(errFail.statusCode, 401);
  });

  it('verifyToken melindungi endpoint privat via HTTP-only cookie dan logout menghapus cookie', async () => {
    const resNoCookie = createMockRes();
    verifyToken({ cookies: {} }, resNoCookie, () => {});
    assert.equal(resNoCookie.statusCode, 401);

    const token = jwt.sign(
      {
        id: 5,
        username: 'dewi_123',
        email: 'dewi@posyandu.id',
        nama: 'Dewi',
        role: 'kader',
        posyandu: 'Posyandu RW 03',
      },
      env.jwtAccessSecret,
      { expiresIn: '15m' }
    );
    const reqAuth = { cookies: { accessToken: token } };
    let nextCalled = false;
    verifyToken(reqAuth, createMockRes(), () => {
      nextCalled = true;
    });
    assert.equal(nextCalled, true);
    assert.equal(reqAuth.user.email, 'dewi@posyandu.id');
    assert.equal(reqAuth.user.role, 'kader');

    const resLogout = createMockRes();
    await logout({}, resLogout);
    assert.deepEqual(
      resLogout.cookiesCleared.map((c) => c.name),
      ['accessToken', 'refreshToken']
    );
    assert.equal(resLogout.cookiesCleared[0].options.httpOnly, true);
  });
});
