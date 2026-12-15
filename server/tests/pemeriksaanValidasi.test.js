import { afterEach, describe, it, mock } from 'node:test';
import assert from 'node:assert/strict';
import { pool } from '../src/db/pool.js';
import { createPemeriksaan } from '../src/controllers/pemeriksaanController.js';
import { getTodayWibIso, validasiPemeriksaan } from '../src/utils/validasi.js';

describe('Validasi Pemeriksaan WIB, Penurunan Periode, dan kader_nama', () => {
  afterEach(() => {
    mock.restoreAll();
  });

  it('menghitung tanggal WIB dan menurunkan periode_bulan serta periode_tahun dari tanggal_periksa', () => {
    const wibToday = getTodayWibIso(new Date('2026-12-15T17:30:00.000Z')); // 16 Des 00:30 WIB
    assert.equal(wibToday, '2026-12-16');

    const res = validasiPemeriksaan(
      'bayi_balita',
      {
        periode_bulan: 1,
        periode_tahun: 2025,
        tanggal_periksa: '2026-12-15',
        bb: 12.5,
        tb: 88,
        lingkar_kepala: 48,
        lila: 15.5,
        imunisasi_diberikan: false,
      },
      false,
      '2026-12-16'
    );

    assert.equal(res.valid, true);
    assert.equal(res.data.periode_bulan, 12);
    assert.equal(res.data.periode_tahun, 2026);
  });

  it('menolak tanggal_periksa masa depan atau di luar bulan berjalan pada input pemeriksaan baru', () => {
    const masaDepan = validasiPemeriksaan(
      'remaja',
      {
        tanggal_periksa: '2026-12-20',
        bb: 48,
        tb: 158,
        lingkar_pinggang: 68,
        lila: 23,
      },
      false,
      '2026-12-15'
    );
    assert.equal(masaDepan.valid, false);
    assert.match(masaDepan.errors.tanggal_periksa, /melebihi tanggal hari ini/i);

    const bulanLalu = validasiPemeriksaan(
      'remaja',
      {
        tanggal_periksa: '2026-11-30',
        bb: 48,
        tb: 158,
        lingkar_pinggang: 68,
        lila: 23,
      },
      false,
      '2026-12-15'
    );
    assert.equal(bulanLalu.valid, false);
    assert.match(bulanLalu.errors.tanggal_periksa, /bulan berjalan/i);
  });

  it('createPemeriksaan mengembalikan kader_nama dari req.user.nama', async () => {
    const todayWib = getTodayWibIso();
    const bulan = Number(todayWib.slice(5, 7));
    const tahun = Number(todayWib.slice(0, 4));

    mock.method(pool, 'query', async (sql) => {
      if (sql.includes('FROM warga WHERE id')) {
        return { rows: [{ id: 6, nama: 'Arka', kategori: 'bayi_balita' }], rowCount: 1 };
      }
      if (sql.includes('SELECT id FROM pemeriksaan')) {
        return { rows: [], rowCount: 0 };
      }
      if (sql.includes('SELECT bb, tb')) {
        return { rows: [], rowCount: 0 };
      }
      if (sql.includes('INSERT INTO pemeriksaan')) {
        return {
          rows: [
            {
              id: 501,
              warga_id: 6,
              periode_bulan: bulan,
              periode_tahun: tahun,
              tanggal_periksa: todayWib,
              bb: 12.5,
              tb: 88,
              lingkar_kepala: 48,
              lila: 15.5,
              lingkar_pinggang: null,
              sistolik: null,
              diastolik: null,
              imunisasi_diberikan: false,
              jenis_imunisasi: null,
              catatan: null,
              kader_id: 2,
              created_at: new Date().toISOString(),
              updated_at: new Date().toISOString(),
            },
          ],
          rowCount: 1,
        };
      }
      return { rows: [], rowCount: 0 };
    });

    let statusCode = 200;
    let body = null;
    const req = {
      user: { id: 2, nama: 'Siti Aminah', role: 'kader' },
      body: {
        warga_id: 6,
        tanggal_periksa: todayWib,
        bb: 12.5,
        tb: 88,
        lingkar_kepala: 48,
        lila: 15.5,
        imunisasi_diberikan: false,
      },
    };
    const res = {
      status(code) {
        statusCode = code;
        return this;
      },
      json(data) {
        body = data;
        return this;
      },
    };

    let nextErr = null;
    await createPemeriksaan(req, res, (err) => {
      nextErr = err;
    });

    assert.equal(nextErr, null);
    assert.equal(statusCode, 201);
    assert.equal(body.data.kader_nama, 'Siti Aminah');
  });
});
