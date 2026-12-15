import { configureStore } from '@reduxjs/toolkit';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import wargaReducer from '../../features/warga/wargaSlice';
import api from '../../services/api';
import CariWargaPage from '../CariWargaPage';

vi.mock('../../services/api', () => ({
  default: {
    get: vi.fn(),
    post: vi.fn(),
  },
}));

function renderCariWarga(initialEntry = '/warga') {
  const store = configureStore({
    reducer: {
      warga: wargaReducer,
    },
  });

  return render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[initialEntry]}>
        <Routes>
          <Route path="/warga" element={<CariWargaPage />} />
          <Route path="/warga/baru" element={<div>Halaman Registrasi</div>} />
          <Route path="/warga/:id" element={<div>Halaman Profil Warga</div>} />
          <Route
            path="/warga/:id/periksa"
            element={<div>Halaman Form Pemeriksaan</div>}
          />
        </Routes>
      </MemoryRouter>
    </Provider>
  );
}

describe('CariWargaPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('memuat daftar warga, melakukan pencarian, dan menyaring kategori via API', async () => {
    api.get.mockResolvedValueOnce({
      data: {
        data: [
          {
            id: 1,
            nik: '3578012345670001',
            nama: 'Budi Santoso',
            jenis_kelamin: 'L',
            tanggal_lahir: '2024-08-12',
            umur: { tahun: 2, bulan: 4, totalBulan: 28, label: '2 tahun 4 bulan' },
            kategori: 'bayi_balita',
            nama_wali: 'Ibu Sari',
            rt: 1,
            rw: 3,
            sudah_diperiksa_bulan_ini: true,
          },
        ],
        pagination: { page: 1, limit: 10, total: 12, totalPages: 2 },
      },
    });

    renderCariWarga('/warga');

    expect(await screen.findByText('Budi Santoso')).toBeInTheDocument();
    expect(screen.getByText('Halaman 1 dari 2')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Daftarkan Warga Baru/i })).toBeInTheDocument();

    // Cari nama warga lewat form submit
    api.get.mockResolvedValueOnce({
      data: {
        data: [],
        pagination: { page: 1, limit: 10, total: 0, totalPages: 1 },
      },
    });

    const inputCari = screen.getByLabelText('Cari nama atau NIK');
    fireEvent.change(inputCari, { target: { value: 'Zainab' } });
    fireEvent.click(screen.getByRole('button', { name: 'Cari' }));

    await waitFor(() => {
      expect(api.get).toHaveBeenLastCalledWith('/warga', {
        params: { q: 'Zainab', page: 1, limit: 10 },
      });
    });

    expect(await screen.findByText('Warga tidak ditemukan')).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Tambah Warga Baru' })
    ).toBeInTheDocument();

    // Filter kategori Lansia
    api.get.mockResolvedValueOnce({
      data: {
        data: [
          {
            id: 4,
            nik: '3578012345670004',
            nama: 'Mbah Karso',
            jenis_kelamin: 'L',
            tanggal_lahir: '1960-01-01',
            umur: { tahun: 66, bulan: 11, totalBulan: 803, label: '66 tahun 11 bulan' },
            kategori: 'lansia',
            rt: 2,
            rw: 3,
            sudah_diperiksa_bulan_ini: false,
          },
        ],
        pagination: { page: 1, limit: 10, total: 1, totalPages: 1 },
      },
    });

    fireEvent.click(screen.getByRole('button', { name: 'Lansia' }));
    await waitFor(() => {
      expect(api.get).toHaveBeenLastCalledWith('/warga', {
        params: { q: 'Zainab', kategori: 'lansia', page: 1, limit: 10 },
      });
    });
    expect(await screen.findByText('Mbah Karso')).toBeInTheDocument();
  });

  it('menampilkan banner mode periksa dan mengarahkan kartu ke /warga/:id/periksa', async () => {
    api.get.mockResolvedValueOnce({
      data: {
        data: [
          {
            id: 7,
            nik: '3578012345670007',
            nama: 'Ayu Lestari',
            jenis_kelamin: 'P',
            tanggal_lahir: '2025-01-10',
            umur: { tahun: 1, bulan: 11, totalBulan: 23, label: '1 tahun 11 bulan' },
            kategori: 'bayi_balita',
            nama_wali: 'Ibu Rina',
            rt: 3,
            rw: 3,
            sudah_diperiksa_bulan_ini: false,
          },
        ],
        pagination: { page: 1, limit: 10, total: 1, totalPages: 1 },
      },
    });

    renderCariWarga('/warga?mode=periksa');

    expect(
      screen.getByText('Pilih warga yang akan diperiksa bulan ini')
    ).toBeInTheDocument();
    expect(await screen.findByText('Ayu Lestari')).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole('button', { name: 'Mulai Pemeriksaan untuk Ayu Lestari' })
    );
    expect(await screen.findByText('Halaman Form Pemeriksaan')).toBeInTheDocument();
  });
});
