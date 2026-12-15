import { configureStore } from '@reduxjs/toolkit';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import logbookReducer from '../../features/logbook/logbookSlice';
import api from '../../services/api';
import LogbookPage from '../LogbookPage';

vi.mock('../../services/api', () => ({
  default: {
    get: vi.fn(),
  },
}));

const MOCK_LOGBOOK_API = {
  periode: { bulan: 12, tahun: 2026, kategori: 'semua' },
  sudah_diperiksa: [
    {
      id: 11,
      warga_id: 1,
      periode_bulan: 12,
      periode_tahun: 2026,
      tanggal_periksa: '2026-12-10',
      bb: 62.5,
      tb: 160.5,
      sistolik: 115,
      diastolik: 80,
      lingkar_kepala: null,
      lingkar_pinggang: 80,
      lila: 28,
      catatan: '',
      warga: {
        id: 1,
        nama: 'Agus Setiawan',
        nik: '3578010101850001',
        kategori: 'usia_produktif',
        umur: { tahun: 41, bulan: 0, totalBulan: 492, label: '41 tahun' },
        rt: 1,
        rw: 3,
      },
    },
    {
      id: 12,
      warga_id: 5,
      periode_bulan: 12,
      periode_tahun: 2026,
      tanggal_periksa: '2026-12-09',
      bb: 58,
      tb: 150,
      sistolik: 130,
      diastolik: 80,
      lingkar_kepala: null,
      lingkar_pinggang: 85,
      lila: 25,
      catatan: 'Perlu dicek ulang',
      warga: {
        id: 5,
        nama: 'Sri Wahyuni',
        nik: '3578010502600005',
        kategori: 'lansia',
        umur: { tahun: 66, bulan: 0, totalBulan: 792, label: '66 tahun' },
        rt: 2,
        rw: 3,
      },
    },
  ],
  belum_hadir: [
    {
      id: 6,
      nik: '3578010605240006',
      nama: 'Arka Pratama Putra',
      jenis_kelamin: 'L',
      tanggal_lahir: '2024-05-12',
      umur: { tahun: 2, bulan: 7, totalBulan: 31, label: '2 tahun 7 bulan' },
      kategori: 'bayi_balita',
      alamat: 'Jl. Made Barat No. 4',
      rt: 1,
      rw: 3,
      nama_wali: 'Ibu Rina Kusuma',
    },
  ],
};

const MOCK_TAHUNAN_API = {
  tahun: 2026,
  kategori: 'semua',
  total_warga_terdaftar: 3,
  bulanan: [
    { bulan: 1, jumlah_diperiksa: 1 },
    { bulan: 2, jumlah_diperiksa: 2 },
    { bulan: 12, jumlah_diperiksa: 2 },
  ],
};

function renderLogbook(initialEntry = '/logbook') {
  const store = configureStore({
    reducer: {
      logbook: logbookReducer,
    },
  });

  return render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[initialEntry]}>
        <Routes>
          <Route path="/logbook" element={<LogbookPage />} />
          <Route
            path="/warga/:id/periksa"
            element={<div>Halaman Pemeriksaan Warga</div>}
          />
          <Route path="/warga/:id" element={<div>Halaman Profil Warga</div>} />
        </Routes>
      </MemoryRouter>
    </Provider>
  );
}

describe('LogbookPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    api.get.mockImplementation((url) => {
      if (url === '/logbook') {
        return Promise.resolve({ data: MOCK_LOGBOOK_API });
      }
      return Promise.resolve({ data: MOCK_TAHUNAN_API });
    });
  });

  it('merender filter periode & kategori, 4 kartu KPI, grafik batang tahunan CSS/SVG, dan 2 tab daftar warga', async () => {
    renderLogbook('/logbook');

    expect(
      screen.getByRole('heading', { name: 'Logbook Bulanan' })
    ).toBeInTheDocument();

    // Filter kontrol atas (tanpa tombol Ekspor CSV sesuai AGENTS.md)
    expect(screen.getByLabelText('Bulan')).toBeInTheDocument();
    expect(screen.getByLabelText('Tahun')).toBeInTheDocument();
    expect(screen.getByLabelText('Kategori Warga')).toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: /Ekspor CSV/i })
    ).not.toBeInTheDocument();

    // Data Tab 1: Sudah Diperiksa + KPI
    expect(await screen.findByText('Agus Setiawan')).toBeInTheDocument();
    expect(screen.getByText('3578••••••••0001')).toBeInTheDocument();
    expect(screen.getByText('Terisi')).toBeInTheDocument();
    expect(screen.getByText('Perlu dicek ulang')).toBeInTheDocument();
    expect(screen.getByText('67%')).toBeInTheDocument();

    // Grafik capaian satu tahun kalender
    expect(
      screen.getByRole('img', {
        name: /Diagram batang capaian pemeriksaan tahun/i,
      })
    ).toBeInTheDocument();
    expect(screen.getByText('Jan')).toBeInTheDocument();
    expect(screen.getByText('Des')).toBeInTheDocument();

    // Berpindah ke Tab 2: Daftar Belum Hadir + tombol cepat Catat Pemeriksaan
    fireEvent.click(
      screen.getByRole('tab', { name: /Daftar Belum Hadir \(1\)/i })
    );
    expect(await screen.findByText('Arka Pratama Putra')).toBeInTheDocument();
    expect(
      screen.getByText('Jl. Made Barat No. 4 (RT 01 / RW 03)')
    ).toBeInTheDocument();
    expect(screen.getByText('Ibu Rina Kusuma')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Catat Pemeriksaan' }));
    expect(
      await screen.findByText('Halaman Pemeriksaan Warga')
    ).toBeInTheDocument();
  });

  it('memuat filter ulang saat kategori diubah dan langsung membuka tab belum hadir jika ?tab=belum-hadir', async () => {
    renderLogbook('/logbook?tab=belum-hadir');

    expect(await screen.findByText('Arka Pratama Putra')).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText('Kategori Warga'), {
      target: { value: 'lansia' },
    });

    await waitFor(() => {
      expect(api.get).toHaveBeenCalledWith('/logbook', {
        params: expect.objectContaining({ kategori: 'lansia' }),
      });
    });
  });
});
