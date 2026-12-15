import { query } from '../db/pool.js';
import { AppError } from '../middleware/errorHandler.js';
import { hitungUmur } from '../utils/umur.js';
import {
  deteksiPeringatanPerubahan,
  validasiPemeriksaan,
} from '../utils/validasi.js';
import { formatPemeriksaanRow } from './wargaController.js';

export async function listPemeriksaanByWarga(req, res, next) {
  try {
    const wargaId = Number(req.params.id);
    if (!Number.isInteger(wargaId) || wargaId < 1) {
      throw new AppError(400, 'ID warga tidak valid.', {
        id: 'ID warga harus berupa angka bulat positif.',
      });
    }

    const wargaRes = await query(
      'SELECT id, nik, nama, tanggal_lahir, kategori FROM warga WHERE id = $1',
      [wargaId]
    );
    if (wargaRes.rowCount === 0) {
      throw new AppError(404, 'Data warga tidak ditemukan.');
    }

    const wargaRow = wargaRes.rows[0];
    const tanggalLahir =
      wargaRow.tanggal_lahir instanceof Date
        ? wargaRow.tanggal_lahir.toISOString().slice(0, 10)
        : String(wargaRow.tanggal_lahir).slice(0, 10);

    const historyRes = await query(
      `SELECT p.*, u.nama AS kader_nama
       FROM pemeriksaan p
       JOIN users u ON u.id = p.kader_id
       WHERE p.warga_id = $1
       ORDER BY p.periode_tahun DESC, p.periode_bulan DESC, p.tanggal_periksa DESC, p.id DESC`,
      [wargaId]
    );

    return res.json({
      warga: {
        id: Number(wargaRow.id),
        nik: wargaRow.nik,
        nama: wargaRow.nama,
        kategori: wargaRow.kategori,
        umur: hitungUmur(tanggalLahir),
      },
      data: historyRes.rows.map(formatPemeriksaanRow),
    });
  } catch (err) {
    return next(err);
  }
}

export async function createPemeriksaan(req, res, next) {
  try {
    const wargaId = Number(req.body?.warga_id);
    if (!Number.isInteger(wargaId) || wargaId < 1) {
      throw new AppError(422, 'ID warga wajib dipilih dengan benar.', {
        warga_id: 'ID warga harus berupa angka bulat positif.',
      });
    }

    const wargaRes = await query('SELECT id, nama, kategori FROM warga WHERE id = $1', [
      wargaId,
    ]);
    if (wargaRes.rowCount === 0) {
      throw new AppError(404, 'Data warga tidak ditemukan.', {
        warga_id: 'Warga tidak terdaftar.',
      });
    }

    const warga = wargaRes.rows[0];
    const { valid, errors, data } = validasiPemeriksaan(warga.kategori, req.body, false);
    if (!valid) {
      throw new AppError(422, 'Data pemeriksaan belum valid. Periksa kembali isian Anda.', errors);
    }

    const dupRes = await query(
      `SELECT id FROM pemeriksaan
       WHERE warga_id = $1 AND periode_bulan = $2 AND periode_tahun = $3`,
      [wargaId, data.periode_bulan, data.periode_tahun]
    );
    if (dupRes.rowCount > 0) {
      throw new AppError(
        409,
        `Pemeriksaan untuk ${warga.nama} pada bulan ${data.periode_bulan}/${data.periode_tahun} sudah tercatat.`,
        {
          periode: 'Satu warga hanya boleh memiliki satu catatan pemeriksaan per bulan.',
        }
      );
    }

    // Ambil pemeriksaan periode sebelumnya untuk mendeteksi perubahan besar
    const prevRes = await query(
      `SELECT bb, tb
       FROM pemeriksaan
       WHERE warga_id = $1
         AND (periode_tahun < $2 OR (periode_tahun = $2 AND periode_bulan < $3))
       ORDER BY periode_tahun DESC, periode_bulan DESC
       LIMIT 1`,
      [wargaId, data.periode_tahun, data.periode_bulan]
    );
    const warnings = deteksiPeringatanPerubahan(warga.kategori, data, prevRes.rows[0]);

    const insertRes = await query(
      `INSERT INTO pemeriksaan (
         warga_id, periode_bulan, periode_tahun, tanggal_periksa,
         bb, tb, lingkar_kepala, lila, lingkar_pinggang,
         sistolik, diastolik, imunisasi_diberikan, jenis_imunisasi,
         catatan, kader_id
       ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15)
       RETURNING *`,
      [
        wargaId,
        data.periode_bulan,
        data.periode_tahun,
        data.tanggal_periksa,
        data.bb,
        data.tb,
        data.lingkar_kepala,
        data.lila,
        data.lingkar_pinggang,
        data.sistolik,
        data.diastolik,
        data.imunisasi_diberikan,
        data.jenis_imunisasi,
        data.catatan,
        req.user.id,
      ]
    );

    return res.status(201).json({
      message: 'Data pemeriksaan berhasil disimpan.',
      data: {
        ...formatPemeriksaanRow(insertRes.rows[0]),
        kader_nama: req.user.nama,
      },
      warnings,
    });
  } catch (err) {
    return next(err);
  }
}

export async function updatePemeriksaan(req, res, next) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id < 1) {
      throw new AppError(400, 'ID pemeriksaan tidak valid.', {
        id: 'ID pemeriksaan harus berupa angka bulat positif.',
      });
    }

    const existingRes = await query(
      `SELECT p.*, w.kategori, w.nama AS warga_nama
       FROM pemeriksaan p
       JOIN warga w ON w.id = p.warga_id
       WHERE p.id = $1`,
      [id]
    );
    if (existingRes.rowCount === 0) {
      throw new AppError(404, 'Catatan pemeriksaan tidak ditemukan.');
    }

    const existing = existingRes.rows[0];
    const existingTanggal =
      existing.tanggal_periksa instanceof Date
        ? existing.tanggal_periksa.toISOString().slice(0, 10)
        : String(existing.tanggal_periksa).slice(0, 10);

    const payload = {
      ...req.body,
      periode_bulan:
        req.body?.periode_bulan !== undefined
          ? req.body.periode_bulan
          : existing.periode_bulan,
      periode_tahun:
        req.body?.periode_tahun !== undefined
          ? req.body.periode_tahun
          : existing.periode_tahun,
      tanggal_periksa:
        req.body?.tanggal_periksa !== undefined
          ? req.body.tanggal_periksa
          : existingTanggal,
    };

    const { valid, errors, data } = validasiPemeriksaan(existing.kategori, payload, true);
    if (!valid) {
      throw new AppError(422, 'Data pembaruan pemeriksaan belum valid.', errors);
    }

    // Pastikan tidak bentrok dengan catatan bulan lain milik warga yang sama
    if (
      data.periode_bulan !== Number(existing.periode_bulan) ||
      data.periode_tahun !== Number(existing.periode_tahun)
    ) {
      const dupRes = await query(
        `SELECT id FROM pemeriksaan
         WHERE warga_id = $1 AND periode_bulan = $2 AND periode_tahun = $3 AND id <> $4`,
        [existing.warga_id, data.periode_bulan, data.periode_tahun, id]
      );
      if (dupRes.rowCount > 0) {
        throw new AppError(
          409,
          `Pemeriksaan untuk ${existing.warga_nama} pada bulan ${data.periode_bulan}/${data.periode_tahun} sudah ada.`,
          { periode: 'Periode bulan tersebut sudah terisi.' }
        );
      }
    }

    const prevRes = await query(
      `SELECT bb, tb
       FROM pemeriksaan
       WHERE warga_id = $1
         AND (periode_tahun < $2 OR (periode_tahun = $2 AND periode_bulan < $3))
       ORDER BY periode_tahun DESC, periode_bulan DESC
       LIMIT 1`,
      [existing.warga_id, data.periode_tahun, data.periode_bulan]
    );
    const warnings = deteksiPeringatanPerubahan(existing.kategori, data, prevRes.rows[0]);

    const updateRes = await query(
      `UPDATE pemeriksaan
       SET periode_bulan = $1,
           periode_tahun = $2,
           tanggal_periksa = $3,
           bb = $4,
           tb = $5,
           lingkar_kepala = $6,
           lila = $7,
           lingkar_pinggang = $8,
           sistolik = $9,
           diastolik = $10,
           imunisasi_diberikan = $11,
           jenis_imunisasi = $12,
           catatan = $13,
           kader_id = $14,
           updated_at = now()
       WHERE id = $15
       RETURNING *`,
      [
        data.periode_bulan,
        data.periode_tahun,
        data.tanggal_periksa,
        data.bb,
        data.tb,
        data.lingkar_kepala,
        data.lila,
        data.lingkar_pinggang,
        data.sistolik,
        data.diastolik,
        data.imunisasi_diberikan,
        data.jenis_imunisasi,
        data.catatan,
        req.user.id,
        id,
      ]
    );

    return res.json({
      message: 'Data pemeriksaan berhasil diperbarui.',
      data: formatPemeriksaanRow(updateRes.rows[0]),
      warnings,
    });
  } catch (err) {
    return next(err);
  }
}
