import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import GrafikTrenWarga from '../GrafikTrenWarga';

const RIWAYAT_BALITA = [
  {
    id: 2,
    periode_bulan: 12,
    periode_tahun: 2026,
    tanggal_periksa: '2026-12-10',
    bb: 12.4,
    tb: 88,
    lingkar_kepala: 48.2,
    lila: 16.4,
  },
  {
    id: 1,
    periode_bulan: 11,
    periode_tahun: 2026,
    tanggal_periksa: '2026-11-10',
    bb: 12.0,
    tb: 87,
    lingkar_kepala: 48.0,
    lila: 16.2,
  },
];

describe('GrafikTrenWarga', () => {
  it('merender grafik dasar, tombol ukuran per kategori, dan kalimat kesimpulan', () => {
    render(<GrafikTrenWarga riwayat={RIWAYAT_BALITA} kategori="bayi_balita" />);

    expect(screen.getByText('Grafik Tren Pemeriksaan')).toBeInTheDocument();
    expect(
      screen.getByRole('tab', { name: 'Berat Badan (kg)' })
    ).toHaveAttribute('aria-selected', 'true');
    expect(
      screen.getByRole('tab', { name: 'Tinggi/Panjang Badan (cm)' })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Berat Badan naik 0,4 kg pada Desember 2026/i)
    ).toBeInTheDocument();
  });

  it('mengganti ukuran aktif saat tombol ukuran ditekan dan beralih ke mode tabel', () => {
    render(<GrafikTrenWarga riwayat={RIWAYAT_BALITA} kategori="bayi_balita" />);

    const tabTinggi = screen.getByRole('tab', {
      name: 'Tinggi/Panjang Badan (cm)',
    });
    fireEvent.click(tabTinggi);

    expect(tabTinggi).toHaveAttribute('aria-selected', 'true');
    expect(
      screen.getByText(/Tinggi\/Panjang Badan naik 1 cm pada Desember 2026/i)
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Lihat sebagai tabel' }));
    expect(screen.getByRole('table')).toBeInTheDocument();
    expect(screen.getByText('87 cm')).toBeInTheDocument();
    expect(screen.getByText('88 cm')).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Lihat sebagai grafik' })
    ).toBeInTheDocument();
  });
});
