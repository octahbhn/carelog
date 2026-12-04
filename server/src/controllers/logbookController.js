import { query } from '../db/pool.js';
import { AppError } from '../middleware/errorHandler.js';
import { hitungUmur } from '../utils/umur.js';
import { KATEGORI_VALID } from '../utils/validasi.js';
import { parsePeriodeQuery } from './dashboardController.js';
import { formatPemeriksaanRow } from './wargaController.js';

export async function getLogbookBulanan(req, res, next) {
  try {
    const { bulan, tahun } = parsePeriodeQuery(req.query);
    const kategori = typeof req.query.kategori === 'string' ? req.query.kategori.trim() : '';

    if (kategori && !KATEGORI_VALID.includes(kategori)) {
      throw new AppError(422, 'Parameter kategori tidak valid.', {
        kategori: 'Pilih bayi_balita, remaja, usia_produktif, atau lansia.',
      });
    }

    const sudahParams = [bulan, tahun];
    let kategoriCondition = '';
    if (kategori) {
      sudahParams.push(kategori);
      kategoriCondition = `AND w.kategori = $${sudahParams.length}`;
    }

    const sudahRes = await query(
      `SELECT p.*,
              w.nik, w.nama AS warga_nama, w.jenis_kelamin, w.tanggal_lahir, w.kategori, w.rt, w.rw,
              u.nama AS kader_nama
       FROM pemeriksaan p
       JOIN warga w ON w.id = p.warga_id
       JOIN users u ON u.id = p.kader_id
       WHERE p.periode_bulan = $1
         AND p.periode_tahun = $2
         ${kategoriCondition}
       ORDER BY p.tanggal_periksa DESC, w.nama ASC`,
      sudahParams
    );

    const sudahDiperiksa = sudahRes.rows.map((row) => {
      const tanggalLahir =
        row.tanggal_lahir instanceof Date
          ? row.tanggal_lahir.toISOString().slice(0, 10)
          : String(row.tanggal_lahir).slice(0, 10);

      return {
        ...formatPemeriksaanRow(row),
        warga: {
          id: Number(row.warga_id),
          nik: row.nik,
          nama: row.warga_nama,
          jenis_kelamin: row.jenis_kelamin,
          tanggal_lahir: tanggalLahir,
          umur: hitungUmur(tanggalLahir),
          kategori: row.kategori,
          rt: row.rt !== null ? Number(row.rt) : null,
          rw: row.rw !== null ? Number(row.rw) : null,
        },
      };
    });

    const belumRes = await query(
      `SELECT w.id, w.nik, w.nama, w.jenis_kelamin, w.tanggal_lahir, w.kategori, w.alamat, w.rt, w.rw, w.nama_wali
       FROM warga w
       WHERE NOT EXISTS (
         SELECT 1 FROM pemeriksaan p
         WHERE p.warga_id = w.id
           AND p.periode_bulan = $1
           AND p.periode_tahun = $2
       )
       ${kategoriCondition}
       ORDER BY w.nama ASC`,
      sudahParams
    );

    const belumHadir = belumRes.rows.map((w) => {
      const tanggalLahir =
        w.tanggal_lahir instanceof Date
          ? w.tanggal_lahir.toISOString().slice(0, 10)
          : String(w.tanggal_lahir).slice(0, 10);

      return {
        id: Number(w.id),
        nik: w.nik,
        nama: w.nama,
        jenis_kelamin: w.jenis_kelamin,
        tanggal_lahir: tanggalLahir,
        umur: hitungUmur(tanggalLahir),
        kategori: w.kategori,
        alamat: w.alamat,
        rt: w.rt !== null ? Number(w.rt) : null,
        rw: w.rw !== null ? Number(w.rw) : null,
        nama_wali: w.nama_wali,
      };
    });

    return res.json({
      periode: {
        bulan,
        tahun,
        kategori: kategori || 'semua',
      },
      sudah_diperiksa: sudahDiperiksa,
      belum_hadir: belumHadir,
    });
  } catch (err) {
    return next(err);
  }
}

export async function getLogbookTahunan(req, res, next) {
  try {
    const now = new Date();
    const tahun =
      req.query.tahun !== undefined && req.query.tahun !== ''
        ? Number(req.query.tahun)
        : now.getFullYear();

    if (!Number.isInteger(tahun) || tahun < 2020 || tahun > 2100) {
      throw new AppError(422, 'Parameter tahun tidak valid.', {
        tahun: 'Parameter tahun harus angka bulat antara 2020 sampai 2100.',
      });
    }

    const kategori = typeof req.query.kategori === 'string' ? req.query.kategori.trim() : '';
    if (kategori && !KATEGORI_VALID.includes(kategori)) {
      throw new AppError(422, 'Parameter kategori tidak valid.', {
        kategori: 'Pilih bayi_balita, remaja, usia_produktif, atau lansia.',
      });
    }

    const params = [tahun];
    let joinCondition = '';
    let wargaWhere = '';
    const wargaParams = [];

    if (kategori) {
      params.push(kategori);
      joinCondition = `AND w.kategori = $${params.length}`;
      wargaParams.push(kategori);
      wargaWhere = 'WHERE kategori = $1';
    }

    const [monthlyRes, totalRes] = await Promise.all([
      query(
        `SELECT p.periode_bulan AS bulan, COUNT(*)::INT AS jumlah_diperiksa
         FROM pemeriksaan p
         JOIN warga w ON w.id = p.warga_id
         WHERE p.periode_tahun = $1
           ${joinCondition}
         GROUP BY p.periode_bulan
         ORDER BY p.periode_bulan ASC`,
        params
      ),
      query(`SELECT COUNT(*)::INT AS total FROM warga ${wargaWhere}`, wargaParams),
    ]);

    const countByMonth = new Map();
    for (const row of monthlyRes.rows) {
      countByMonth.set(Number(row.bulan), row.jumlah_diperiksa);
    }

    const bulanan = Array.from({ length: 12 }, (_, idx) => {
      const bulan = idx + 1;
      return {
        bulan,
        jumlah_diperiksa: countByMonth.get(bulan) || 0,
      };
    });

    return res.json({
      tahun,
      kategori: kategori || 'semua',
      total_warga_terdaftar: totalRes.rows[0].total,
      bulanan,
    });
  } catch (err) {
    return next(err);
  }
}
