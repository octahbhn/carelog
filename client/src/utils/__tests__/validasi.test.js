import { describe, expect, it } from 'vitest';
import {
  BATAS_WAJAR,
  FIELD_METRIK_KATEGORI,
  deteksiPeringatanPerubahan,
  validasiInputPemeriksaan,
} from '../validasi';

describe('utils/validasi', () => {
  const todayIso = '2026-12-15';

  it('memvalidasi rentang kewajaran input bayi_balita dan menolak nilai di luar batas', () => {
    const gagal = validasiInputPemeriksaan(
      'bayi_balita',
      {
        tanggal_periksa: '2026-12-15',
        bb: '40',
        tb: '80',
        lingkar_kepala: '45',
        lila: '15',
        imunisasi_diberikan: false,
      },
      todayIso
    );

    expect(gagal.valid).toBe(false);
    expect(gagal.errors.bb).toMatch(/2–25 kg/i);

    const sukses = validasiInputPemeriksaan(
      'bayi_balita',
      {
        tanggal_periksa: '2026-12-15',
        bb: '12,5',
        tb: '88',
        lingkar_kepala: '48',
        lila: '15.5',
        imunisasi_diberikan: true,
        jenis_imunisasi: 'DPT Lanjutan',
      },
      todayIso
    );

    expect(sukses.valid).toBe(true);
    expect(sukses.cleanData.bb).toBe(12.5);
    expect(sukses.cleanData.sistolik).toBeNull();
  });

  it('memvalidasi sistolik harus lebih besar dari diastolik untuk usia_produktif dan lansia', () => {
    const salah = validasiInputPemeriksaan(
      'lansia',
      {
        tanggal_periksa: '2026-12-15',
        bb: '58',
        tb: '155',
        lingkar_pinggang: '82',
        lila: '25',
        sistolik: '80',
        diastolik: '90',
      },
      todayIso
    );

    expect(salah.valid).toBe(false);
    expect(salah.errors.sistolik).toMatch(/lebih besar daripada diastolik/i);
  });

  it('menyesuaikan field per 4 kategori tanpa tekanan darah pada remaja', () => {
    expect(FIELD_METRIK_KATEGORI.remaja).not.toContain('sistolik');
    expect(FIELD_METRIK_KATEGORI.usia_produktif).toContain('sistolik');
    expect(Object.keys(BATAS_WAJAR)).toEqual([
      'bayi_balita',
      'remaja',
      'usia_produktif',
      'lansia',
    ]);
  });

  it('mendeteksi perubahan berat badan > 4 kg atau > 10% dan tinggi badan turun > 1 cm selain lansia', () => {
    const warnBalita = deteksiPeringatanPerubahan(
      'bayi_balita',
      { bb: 8.5, tb: 82 },
      { bb: 12.0, tb: 84 }
    );
    expect(warnBalita).toHaveLength(2);
    expect(warnBalita[0]).toMatch(/Berat badan turun/i);
    expect(warnBalita[1]).toMatch(/Tinggi badan turun/i);

    // Lansia: tinggi badan turun tidak memunculkan peringatan TB
    const warnLansia = deteksiPeringatanPerubahan(
      'lansia',
      { bb: 55, tb: 150 },
      { bb: 55, tb: 153 }
    );
    expect(warnLansia).toHaveLength(0);
  });
});
