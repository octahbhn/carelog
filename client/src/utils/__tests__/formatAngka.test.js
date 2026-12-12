import { describe, expect, it } from 'vitest';
import {
  formatAngkaId,
  formatSelisihAngka,
  formatUmurRingkas,
} from '../formatAngka';

describe('utils/formatAngka', () => {
  it('memformat angka dengan koma desimal Indonesia', () => {
    expect(formatAngkaId(9.4)).toBe('9,4');
    expect(formatAngkaId('12.75')).toBe('12,75');
    expect(formatAngkaId(120)).toBe('120');
    expect(formatAngkaId(0)).toBe('0');
  });

  it('mengembalikan tanda hubung untuk nilai kosong atau bukan angka', () => {
    expect(formatAngkaId(null)).toBe('-');
    expect(formatAngkaId(undefined)).toBe('-');
    expect(formatAngkaId('')).toBe('-');
    expect(formatAngkaId('abc')).toBe('-');
  });

  it('memformat selisih angka absolut dengan koma Indonesia', () => {
    expect(formatSelisihAngka(-0.4)).toBe('0,4');
    expect(formatSelisihAngka(1.25, 2)).toBe('1,25');
    expect(formatSelisihAngka(null)).toBe('-');
  });

  it('memformat umur bayi dalam bulan dan kategori lain dalam tahun', () => {
    expect(formatUmurRingkas({ tahun: 2, totalBulan: 28 }, 'bayi_balita')).toBe('28 bulan');
    expect(formatUmurRingkas({ tahun: 0, totalBulan: 7 }, 'bayi_balita')).toBe('7 bulan');
    expect(formatUmurRingkas({ tahun: 15, totalBulan: 183 }, 'remaja')).toBe('15 tahun');
    expect(formatUmurRingkas({ tahun: 66, totalBulan: 792 }, 'lansia')).toBe('66 tahun');
    expect(formatUmurRingkas(null, 'lansia')).toBe('-');
  });
});
