import { query } from '../db/pool.js';
import { AppError } from '../middleware/errorHandler.js';
import { hitungUmur } from '../utils/umur.js';
import { KATEGORI_VALID, validasiWarga } from '../utils/validasi.js';

function formatNumeric(val) {
  return val === null || val === undefined ? null : Number(val);
}

export function formatPemeriksaanRow(row) {
  if (!row) return null;
  return {
    id: Number(row.id),
    warga_id: Number(row.warga_id),
    periode_bulan: Number(row.periode_bulan),
    periode_tahun: Number(row.periode_tahun),
    tanggal_periksa:
      row.tanggal_periksa instanceof Date
        ? row.tanggal_periksa.toISOString().slice(0, 10)
        : String(row.tanggal_periksa).slice(0, 10),
    bb: formatNumeric(row.bb),
    tb: formatNumeric(row.tb),
    lingkar_kepala: formatNumeric(row.lingkar_kepala),
    lila: formatNumeric(row.lila),
    lingkar_pinggang: formatNumeric(row.lingkar_pinggang),
    sistolik: row.sistolik !== null && row.sistolik !== undefined ? Number(row.sistolik) : null,
    diastolik: row.diastolik !== null && row.diastolik !== undefined ? Number(row.diastolik) : null,
    imunisasi_diberikan: row.imunisasi_diberikan,
    jenis_imunisasi: row.jenis_imunisasi,
    catatan: row.catatan,
    kader_id: Number(row.kader_id),
    kader_nama: row.kader_nama || undefined,
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
}

function formatWargaRow(row) {
  const tanggalLahir =
    row.tanggal_lahir instanceof Date
      ? row.tanggal_lahir.toISOString().slice(0, 10)
      : String(row.tanggal_lahir).slice(0, 10);

  return {
    id: Number(row.id),
    nik: row.nik,
    nama: row.nama,
    jenis_kelamin: row.jenis_kelamin,
    tanggal_lahir: tanggalLahir,
    umur: hitungUmur(tanggalLahir),
    kategori: row.kategori,
    alamat: row.alamat,
    rt: row.rt !== null ? Number(row.rt) : null,
    rw: row.rw !== null ? Number(row.rw) : null,
    nama_wali: row.nama_wali,
    created_by: row.created_by !== null ? Number(row.created_by) : null,
    created_at: row.created_at,
    ...(row.sudah_diperiksa_bulan_ini !== undefined
      ? { sudah_diperiksa_bulan_ini: Boolean(row.sudah_diperiksa_bulan_ini) }
      : {}),
  };
}

export async function listWarga(req, res, next) {
  try {
    const q = typeof req.query.q === 'string' ? req.query.q.trim() : '';
    const kategori = typeof req.query.kategori === 'string' ? req.query.kategori.trim() : '';

    if (kategori && !KATEGORI_VALID.includes(kategori)) {
      throw new AppError(422, 'Filter kategori tidak valid.', {
        kategori: 'Pilih bayi_balita, remaja, usia_produktif, atau lansia.',
      });
    }

    const pageRaw = req.query.page !== undefined ? Number(req.query.page) : 1;
    const limitRaw = req.query.limit !== undefined ? Number(req.query.limit) : 10;

    if (!Number.isInteger(pageRaw) || pageRaw < 1) {
      throw new AppError(422, 'Parameter page harus angka bulat >= 1.', {
        page: 'Nilai page minimal 1.',
      });
    }
    if (!Number.isInteger(limitRaw) || limitRaw < 1 || limitRaw > 50) {
      throw new AppError(422, 'Parameter limit harus angka bulat 1 sampai 50.', {
        limit: 'Nilai limit antara 1 sampai 50.',
      });
    }

    const offset = (pageRaw - 1) * limitRaw;
    const now = new Date();
    const bulanIni = now.getMonth() + 1;
    const tahunIni = now.getFullYear();

    const conditions = [];
    const filterParams = [];

    if (q) {
      filterParams.push(`${q}%`);
      const prefixParam = `$${filterParams.length}`;
      filterParams.push(`%${q}%`);
      const likeParam = `$${filterParams.length}`;
      conditions.push(`(w.nik LIKE ${prefixParam} OR w.nama ILIKE ${likeParam})`);
    }

    if (kategori) {
      filterParams.push(kategori);
      conditions.push(`w.kategori = $${filterParams.length}`);
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

    const countRes = await query(
      `SELECT COUNT(*)::INT AS total FROM warga w ${whereClause}`,
      filterParams
    );
    const total = countRes.rows[0].total;

    const listParams = [...filterParams, bulanIni, tahunIni, limitRaw, offset];
    const bulanParam = `$${filterParams.length + 1}`;
    const tahunParam = `$${filterParams.length + 2}`;
    const limitParam = `$${filterParams.length + 3}`;
    const offsetParam = `$${filterParams.length + 4}`;

    const dataRes = await query(
      `SELECT w.*,
              EXISTS (
                SELECT 1 FROM pemeriksaan p
                WHERE p.warga_id = w.id
                  AND p.periode_bulan = ${bulanParam}
                  AND p.periode_tahun = ${tahunParam}
              ) AS sudah_diperiksa_bulan_ini
       FROM warga w
       ${whereClause}
       ORDER BY w.nama ASC, w.id ASC
       LIMIT ${limitParam} OFFSET ${offsetParam}`,
      listParams
    );

    return res.json({
      data: dataRes.rows.map(formatWargaRow),
      pagination: {
        page: pageRaw,
        limit: limitRaw,
        total,
        totalPages: Math.max(1, Math.ceil(total / limitRaw)),
      },
    });
  } catch (err) {
    return next(err);
  }
}

export async function getWargaById(req, res, next) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id < 1) {
      throw new AppError(400, 'ID warga tidak valid.', {
        id: 'ID warga harus berupa angka bulat positif.',
      });
    }

    const wargaRes = await query('SELECT * FROM warga WHERE id = $1', [id]);
    if (wargaRes.rowCount === 0) {
      throw new AppError(404, 'Data warga tidak ditemukan.');
    }

    const now = new Date();
    const bulanIni = now.getMonth() + 1;
    const tahunIni = now.getFullYear();

    const lastRes = await query(
      `SELECT p.*, u.nama AS kader_nama
       FROM pemeriksaan p
       JOIN users u ON u.id = p.kader_id
       WHERE p.warga_id = $1
       ORDER BY p.periode_tahun DESC, p.periode_bulan DESC, p.tanggal_periksa DESC, p.id DESC
       LIMIT 1`,
      [id]
    );

    const monthRes = await query(
      `SELECT p.*, u.nama AS kader_nama
       FROM pemeriksaan p
       JOIN users u ON u.id = p.kader_id
       WHERE p.warga_id = $1 AND p.periode_bulan = $2 AND p.periode_tahun = $3
       LIMIT 1`,
      [id, bulanIni, tahunIni]
    );

    return res.json({
      warga: {
        ...formatWargaRow(wargaRes.rows[0]),
        sudah_diperiksa_bulan_ini: monthRes.rowCount > 0,
        pemeriksaan_terakhir: formatPemeriksaanRow(lastRes.rows[0]),
        pemeriksaan_bulan_ini: formatPemeriksaanRow(monthRes.rows[0]),
      },
    });
  } catch (err) {
    return next(err);
  }
}

export async function createWarga(req, res, next) {
  try {
    const { valid, errors, data } = validasiWarga(req.body);
    if (!valid) {
      throw new AppError(422, 'Data pendaftaran warga belum valid.', errors);
    }

    const existing = await query('SELECT id, nama FROM warga WHERE nik = $1', [data.nik]);
    if (existing.rowCount > 0) {
      const pemilik = existing.rows[0];
      throw new AppError(
        409,
        `NIK ini sudah terdaftar atas nama ${pemilik.nama}.`,
        { nik: `NIK ini sudah terdaftar atas nama ${pemilik.nama}.` },
        { existingWarga: { id: Number(pemilik.id), nama: pemilik.nama } }
      );
    }

    const insertRes = await query(
      `INSERT INTO warga (nik, nama, jenis_kelamin, tanggal_lahir, kategori, alamat, rt, rw, nama_wali, created_by)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
       RETURNING *`,
      [
        data.nik,
        data.nama,
        data.jenis_kelamin,
        data.tanggal_lahir,
        data.kategori,
        data.alamat,
        data.rt,
        data.rw,
        data.nama_wali,
        req.user.id,
      ]
    );

    return res.status(201).json({
      message: 'Data warga berhasil disimpan.',
      warga: formatWargaRow(insertRes.rows[0]),
    });
  } catch (err) {
    return next(err);
  }
}
