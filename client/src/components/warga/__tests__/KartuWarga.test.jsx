import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import KartuWarga from '../KartuWarga';

const CONTOH_BALITA = {
  id: 7,
  nik: '3578012345670007',
  nama: 'Budi Santoso',
  jenis_kelamin: 'L',
  tanggal_lahir: '2024-08-12',
  umur: { tahun: 2, bulan: 4, totalBulan: 28, label: '2 tahun 4 bulan' },
  kategori: 'bayi_balita',
  alamat: 'Jl. Made Selatan No. 5',
  rt: 1,
  rw: 3,
  nama_wali: 'Siti Aminah',
  sudah_diperiksa_bulan_ini: true,
};

const CONTOH_LANSIA = {
  id: 12,
  nik: '3578012345670012',
  nama: 'Mbah Karso',
  jenis_kelamin: 'L',
  tanggal_lahir: '1960-05-10',
  umur: { tahun: 66, bulan: 7, totalBulan: 799, label: '66 tahun 7 bulan' },
  kategori: 'lansia',
  alamat: 'Jl. Made Utara No. 8',
  rt: 2,
  rw: 3,
  nama_wali: null,
  sudah_diperiksa_bulan_ini: false,
};

describe('KartuWarga', () => {
  it('menampilkan identitas ringkas balita, NIK tersamarkan, nama wali, dan chip Terisi serta seluruh kartu dapat ditekan', () => {
    const onSelect = vi.fn();
    render(<KartuWarga warga={CONTOH_BALITA} onSelect={onSelect} />);

    expect(screen.getByText('Budi Santoso')).toBeInTheDocument();
    expect(screen.getByText('3578••••••••0007')).toBeInTheDocument();
    expect(screen.getByText('Bayi/Balita')).toBeInTheDocument();
    expect(screen.getByText('28 bulan')).toBeInTheDocument();
    expect(screen.getByText('Siti Aminah')).toBeInTheDocument();
    expect(screen.getByText('Terisi')).toBeInTheDocument();
    expect(screen.getByText('Buka Profil')).toBeInTheDocument();

    const tombolKartu = screen.getByRole('button', {
      name: 'Buka Profil untuk Budi Santoso',
    });
    fireEvent.click(tombolKartu);
    expect(onSelect).toHaveBeenCalledWith(CONTOH_BALITA);
  });

  it('menampilkan domisili RT/RW, chip Belum diukur, dan label aksi mode periksa untuk warga belum diperiksa', () => {
    const onSelect = vi.fn();
    render(<KartuWarga warga={CONTOH_LANSIA} mode="periksa" onSelect={onSelect} />);

    expect(screen.getByText('Mbah Karso')).toBeInTheDocument();
    expect(screen.getByText('3578••••••••0012')).toBeInTheDocument();
    expect(screen.getByText('Lansia')).toBeInTheDocument();
    expect(screen.getByText('66 tahun')).toBeInTheDocument();
    expect(screen.getByText('RT 02 / RW 03')).toBeInTheDocument();
    expect(screen.getByText('Belum diukur')).toBeInTheDocument();
    expect(screen.getByText('Mulai Pemeriksaan')).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole('button', { name: 'Mulai Pemeriksaan untuk Mbah Karso' })
    );
    expect(onSelect).toHaveBeenCalledWith(CONTOH_LANSIA);
  });
});
