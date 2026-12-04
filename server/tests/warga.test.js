import { describe, it, mock } from 'node:test';
import assert from 'node:assert/strict';
import { pool } from '../src/db/pool.js';
import { listWarga } from '../src/controllers/wargaController.js';

describe('GET /api/warga (listWarga)', () => {
  it('mengembalikan field boolean sudah_diperiksa_bulan_ini untuk setiap warga', async () => {
    const queryMock = mock.method(pool, 'query', async (sql) => {
      if (sql.includes('COUNT(*)')) {
        return { rows: [{ total: 2 }], rowCount: 2 };
      }
      return {
        rows: [
          {
            id: 1,
            nik: '3578031205230001',
            nama: 'Arka Pratama Putra',
            jenis_kelamin: 'L',
            tanggal_lahir: '2023-05-12',
            kategori: 'bayi_balita',
            alamat: 'Jl. Made Barat No. 4',
            rt: 1,
            rw: 3,
            nama_wali: 'Siti Aminah',
            created_by: 1,
            created_at: '2026-12-01T00:00:00Z',
            sudah_diperiksa_bulan_ini: true,
          },
          {
            id: 7,
            nik: '3578030909220007',
            nama: 'Fathan Alghifari',
            jenis_kelamin: 'L',
            tanggal_lahir: '2022-09-09',
            kategori: 'bayi_balita',
            alamat: 'Jl. Made Barat No. 15',
            rt: 1,
            rw: 3,
            nama_wali: 'Fitri Handayani',
            created_by: 1,
            created_at: '2026-12-01T00:00:00Z',
            sudah_diperiksa_bulan_ini: false,
          },
        ],
        rowCount: 2,
      };
    });

    const req = { query: { page: '1', limit: '10' } };
    let jsonBody = null;
    const res = {
      json(body) {
        jsonBody = body;
        return this;
      },
    };
    let nextErr = null;
    await listWarga(req, res, (err) => {
      nextErr = err;
    });

    queryMock.mock.restore();

    assert.equal(nextErr, null);
    assert.equal(jsonBody.data.length, 2);
    assert.strictEqual(jsonBody.data[0].sudah_diperiksa_bulan_ini, true);
    assert.strictEqual(jsonBody.data[1].sudah_diperiksa_bulan_ini, false);
  });
});
