import { query } from '../db/pool.js';
import { AppError } from '../middleware/errorHandler.js';
import { KATEGORI_VALID } from '../utils/validasi.js';

export function parsePeriodeQuery(queryObj) {
  const now = new Date();
  const bulan =
    queryObj.bulan !== undefined && queryObj.bulan !== ''
      ? Number(queryObj.bulan)
      : now.getMonth() + 1;
  const tahun =
    queryObj.tahun !== undefined && queryObj.tahun !== ''
      ? Number(queryObj.tahun)
      : now.getFullYear();

  const errors = {};
  if (!Number.isInteger(bulan) || bulan < 1 || bulan > 12) {
    errors.bulan = 'Parameter bulan harus angka bulat antara 1 sampai 12.';
  }
  if (!Number.isInteger(tahun) || tahun < 2020 || tahun > 2100) {
    errors.tahun = 'Parameter tahun harus angka bulat antara 2020 sampai 2100.';
  }

  if (Object.keys(errors).length > 0) {
    throw new AppError(422, 'Parameter periode tidak valid.', errors);
  }

  return { bulan, tahun };
}

export async function getRingkasan(req, res, next) {
  try {
    const { bulan, tahun } = parsePeriodeQuery(req.query);

    const result = await query(
      `SELECT w.kategori,
              COUNT(w.id)::INT AS terdaftar,
              COUNT(p.id)::INT AS sudah_diperiksa
       FROM warga w
       LEFT JOIN pemeriksaan p
         ON p.warga_id = w.id
        AND p.periode_bulan = $1
        AND p.periode_tahun = $2
       GROUP BY w.kategori`,
      [bulan, tahun]
    );

    const mapByKategori = new Map();
    for (const row of result.rows) {
      mapByKategori.set(row.kategori, {
        terdaftar: row.terdaftar,
        sudah_diperiksa: row.sudah_diperiksa,
      });
    }

    let totalWarga = 0;
    let totalSudah = 0;

    const perKategori = KATEGORI_VALID.map((kat) => {
      const stat = mapByKategori.get(kat) || { terdaftar: 0, sudah_diperiksa: 0 };
      const belum = stat.terdaftar - stat.sudah_diperiksa;
      totalWarga += stat.terdaftar;
      totalSudah += stat.sudah_diperiksa;
      return {
        kategori: kat,
        terdaftar: stat.terdaftar,
        sudah_diperiksa: stat.sudah_diperiksa,
        belum_diperiksa: belum,
      };
    });

    return res.json({
      periode: { bulan, tahun },
      total_warga: totalWarga,
      sudah_diperiksa: totalSudah,
      belum_diperiksa: totalWarga - totalSudah,
      per_kategori: perKategori,
    });
  } catch (err) {
    return next(err);
  }
}
