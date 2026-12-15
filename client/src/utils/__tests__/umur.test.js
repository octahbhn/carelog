import { describe, expect, it } from 'vitest';
import {
  DAFTAR_KATEGORI,
  LABEL_KATEGORI,
  hitungUmur,
  saranKategoriDariUmur,
} from '../umur';

describe('utils/umur', () => {
  const refDate = new Date(2026, 11, 12); // 12 Desember 2026

  it('menghitung umur bayi dalam bulan dan tahun-bulan dengan tepat', () => {
    expect(hitungUmur('2026-04-12', refDate)).toEqual({
      tahun: 0,
      bulan: 8,
      totalBulan: 8,
      label: '8 bulan',
    });

    expect(hitungUmur('2024-08-15', refDate)).toEqual({
      tahun: 2,
      bulan: 3,
      totalBulan: 27,
      label: '2 tahun 3 bulan',
    });

    expect(hitungUmur('2021-12-12', refDate)).toEqual({
      tahun: 5,
      bulan: 0,
      totalBulan: 60,
      label: '5 tahun',
    });
  });

  it('mengembalikan objek kosong jika tanggal lahir invalid atau di masa depan', () => {
    const kosong = { tahun: null, bulan: null, totalBulan: null, label: '-' };
    expect(hitungUmur('', refDate)).toEqual(kosong);
    expect(hitungUmur('2024-02-31', refDate)).toEqual(kosong);
    expect(hitungUmur('2027-01-01', refDate)).toEqual(kosong);
  });

  it('menyarankan kategori otomatis sesuai aturan umur (5–9 tahun manual)', () => {
    expect(saranKategoriDariUmur('2023-01-10', refDate)).toBe('bayi_balita'); // 3 th
    expect(saranKategoriDariUmur('2021-12-12', refDate)).toBeNull(); // 5 th (manual)
    expect(saranKategoriDariUmur('2017-05-01', refDate)).toBeNull(); // 9 th (manual)
    expect(saranKategoriDariUmur('2016-12-12', refDate)).toBe('remaja'); // 10 th
    expect(saranKategoriDariUmur('2008-12-12', refDate)).toBe('remaja'); // 18 th
    expect(saranKategoriDariUmur('2007-12-12', refDate)).toBe('usia_produktif'); // 19 th
    expect(saranKategoriDariUmur('1967-12-12', refDate)).toBe('usia_produktif'); // 59 th
    expect(saranKategoriDariUmur('1966-12-12', refDate)).toBe('lansia'); // 60 th
  });

  it('menyediakan label dan daftar 4 kategori lengkap', () => {
    expect(Object.keys(LABEL_KATEGORI)).toEqual([
      'bayi_balita',
      'remaja',
      'usia_produktif',
      'lansia',
    ]);
    expect(DAFTAR_KATEGORI).toHaveLength(4);
  });
});
