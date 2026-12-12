import { describe, expect, it } from 'vitest';
import { maskNik } from '../maskNik';

describe('utils/maskNik', () => {
  it('menyamarkan NIK 16 digit dengan menyisakan 4 digit awal dan 4 digit akhir', () => {
    expect(maskNik('3578012345670001')).toBe('3578••••••••0001');
    expect(maskNik(' 3578012345678910 ')).toBe('3578••••••••8910');
  });

  it('menangani NIK kosong, null, atau terlalu pendek dengan aman', () => {
    expect(maskNik('')).toBe('-');
    expect(maskNik(null)).toBe('-');
    expect(maskNik(undefined)).toBe('-');
    expect(maskNik('1234')).toBe('1234');
  });
});
