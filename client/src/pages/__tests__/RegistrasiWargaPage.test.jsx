import { configureStore } from '@reduxjs/toolkit';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import wargaReducer from '../../features/warga/wargaSlice';
import api from '../../services/api';
import RegistrasiWargaPage from '../RegistrasiWargaPage';

vi.mock('../../services/api', () => ({
  default: {
    get: vi.fn(),
    post: vi.fn(),
  },
}));

function renderRegistrasi() {
  const store = configureStore({
    reducer: {
      warga: wargaReducer,
    },
  });

  return render(
    <Provider store={store}>
      <MemoryRouter initialEntries={['/warga/baru']}>
        <Routes>
          <Route path="/warga/baru" element={<RegistrasiWargaPage />} />
          <Route path="/warga" element={<div>Halaman Pencarian</div>} />
          <Route path="/warga/:id" element={<div>Halaman Profil Warga</div>} />
        </Routes>
      </MemoryRouter>
    </Provider>
  );
}

describe('RegistrasiWargaPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('memvalidasi field wajib, panjang NIK 16 digit, tanggal lahir masa depan, dan saran kategori umur', () => {
    renderRegistrasi();

    expect(screen.getAllByText('Langkah 1 dari 3').length).toBeGreaterThan(0);
    fireEvent.click(screen.getByRole('button', { name: 'Lanjut' }));

    expect(
      screen.getByText('NIK wajib diisi dengan 16 angka sesuai KK atau KTP.')
    ).toBeInTheDocument();
    expect(
      screen.getByText('Nama lengkap wajib diisi sesuai KK atau KTP.')
    ).toBeInTheDocument();
    expect(
      screen.getByText('Pilih jenis kelamin warga (Laki-laki atau Perempuan).')
    ).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Nomor Induk Kependudukan/i), {
      target: { value: '3578012345' },
    });
    fireEvent.change(screen.getByLabelText(/Tanggal Lahir/i), {
      target: { value: '2099-01-01' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Lanjut' }));

    expect(
      screen.getByText('NIK harus 16 angka. Anda baru mengisi 10 angka.')
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        'Tanggal lahir tidak boleh di masa depan. Pilih tanggal hari ini atau sebelumnya.'
      )
    ).toBeInTheDocument();

    // Umur 2 tahun -> saran otomatis Bayi/Balita dan muncul input Nama Orang Tua / Wali
    fireEvent.change(screen.getByLabelText(/Tanggal Lahir/i), {
      target: { value: '2024-06-15' },
    });
    expect(screen.getByLabelText(/Nama Orang Tua \/ Wali/i)).toBeInTheDocument();

    // Umur 7 tahun (5-9 tahun) -> tidak ada saran otomatis, pilih manual
    fireEvent.change(screen.getByLabelText(/Tanggal Lahir/i), {
      target: { value: '2019-06-15' },
    });
    expect(
      screen.getByText(/Umur 5 sampai 9 tahun tidak memiliki saran kategori otomatis/i)
    ).toBeInTheDocument();
    expect(
      screen.queryByLabelText(/Nama Orang Tua \/ Wali/i)
    ).not.toBeInTheDocument();
  });

  it('mendeteksi duplikasi NIK secara langsung via GET /warga?q=<nik> dan mencegah lanjut', async () => {
    api.get.mockResolvedValueOnce({
      data: {
        data: [
          {
            id: 5,
            nik: '3578012345670005',
            nama: 'Budi Santoso',
          },
        ],
      },
    });

    renderRegistrasi();

    fireEvent.change(screen.getByLabelText(/Nomor Induk Kependudukan/i), {
      target: { value: '3578012345670005' },
    });

    await waitFor(
      () => {
        expect(api.get).toHaveBeenCalledWith('/warga', {
          params: { q: '3578012345670005', limit: 10 },
        });
      },
      { timeout: 1500 }
    );

    expect(
      await screen.findByText(
        'NIK ini sudah terdaftar atas nama Budi Santoso. Buka profilnya?'
      )
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Buka Profil Budi Santoso' })
    ).toBeInTheDocument();
  });

  it('menangani error 409 saat submit dan menampilkan tombol ke profil warga yang sudah terdaftar', async () => {
    api.get.mockResolvedValueOnce({ data: { data: [] } });
    api.post.mockRejectedValueOnce({
      response: {
        status: 409,
        data: {
          message: 'NIK ini sudah terdaftar atas nama Dewi Lestari.',
          errors: { nik: 'NIK ini sudah terdaftar atas nama Dewi Lestari.' },
          existingWarga: { id: 9, nama: 'Dewi Lestari' },
        },
      },
    });

    renderRegistrasi();

    fireEvent.change(screen.getByLabelText(/Nomor Induk Kependudukan/i), {
      target: { value: '3578012345670009' },
    });
    expect(
      await screen.findByText('NIK belum terdaftar dan siap digunakan', {}, { timeout: 1500 })
    ).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Nama Lengkap/i), {
      target: { value: 'Dewi Baru' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Perempuan' }));
    fireEvent.change(screen.getByLabelText(/Tanggal Lahir/i), {
      target: { value: '1995-03-10' },
    });

    // Langkah 1 -> 2 -> 3
    fireEvent.click(screen.getByRole('button', { name: 'Lanjut' }));
    expect(
      (await screen.findAllByText('Langkah 2 dari 3')).length
    ).toBeGreaterThan(0);
    fireEvent.click(screen.getByRole('button', { name: 'Lanjut' }));
    expect(
      (await screen.findAllByText('Langkah 3 dari 3')).length
    ).toBeGreaterThan(0);

    // Konfirmasi simpan
    fireEvent.click(screen.getByRole('button', { name: 'Simpan Data' }));
    expect(
      await screen.findByRole('dialog')
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Simpan' }));

    expect(
      await screen.findByText(
        'NIK ini sudah terdaftar atas nama Dewi Lestari. Buka profilnya?'
      )
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Buka Profil Dewi Lestari' })
    ).toBeInTheDocument();
  });
});
