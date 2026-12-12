import { configureStore } from '@reduxjs/toolkit';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import pemeriksaanReducer from '../../features/pemeriksaan/pemeriksaanSlice';
import wargaReducer from '../../features/warga/wargaSlice';
import api from '../../services/api';
import ProfilWargaPage from '../ProfilWargaPage';

vi.mock('../../services/api', () => ({
  default: {
    get: vi.fn(),
  },
}));

function renderProfil(wargaId = '1') {
  const store = configureStore({
    reducer: {
      warga: wargaReducer,
      pemeriksaan: pemeriksaanReducer,
    },
  });

  return render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[`/warga/${wargaId}`]}>
        <Routes>
          <Route path="/warga/:id" element={<ProfilWargaPage />} />
          <Route path="/warga" element={<div>Halaman Pencarian</div>} />
          <Route
            path="/warga/:id/periksa"
            element={<div>Form Pemeriksaan</div>}
          />
        </Routes>
      </MemoryRouter>
    </Provider>
  );
}

describe('ProfilWargaPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('menampilkan keadaan kosong, toggle Tampilkan NIK, dan tombol Catat Pemeriksaan Bulan Ini saat belum ada riwayat', async () => {
    api.get.mockImplementation((url) => {
      if (url === '/warga/1') {
        return Promise.resolve({
          data: {
            warga: {
              id: 1,
              nik: '3578012345670001',
              nama: 'Rania Putri',
              jenis_kelamin: 'P',
              tanggal_lahir: '2024-08-12',
              umur: { tahun: 2, bulan: 4, totalBulan: 28, label: '2 tahun 4 bulan' },
              kategori: 'bayi_balita',
              alamat: 'Jl. Made Selatan No. 3',
              rt: 1,
              rw: 3,
              nama_wali: 'Ibu Maya',
              sudah_diperiksa_bulan_ini: false,
              pemeriksaan_terakhir: null,
              pemeriksaan_bulan_ini: null,
            },
          },
        });
      }
      return Promise.resolve({
        data: {
          warga: { id: 1, nama: 'Rania Putri', kategori: 'bayi_balita' },
          data: [],
        },
      });
    });

    renderProfil('1');

    expect(await screen.findByText('Rania Putri')).toBeInTheDocument();
    expect(
      screen.getByText('Belum ada riwayat. Data akan muncul setelah pemeriksaan pertama.')
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Catat Pemeriksaan Bulan Ini' })
    ).toBeInTheDocument();

    // Toggle NIK tersamarkan -> tampil penuh -> sembunyikan lagi
    expect(screen.getByText('3578••••••••0001')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Tampilkan NIK' }));
    expect(screen.getByText('3578012345670001')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Sembunyikan NIK' }));
    expect(screen.getByText('3578••••••••0001')).toBeInTheDocument();
  });

  it('menampilkan tombol Lihat Pemeriksaan Bulan Ini, kalimat selisih, grafik, dan modal detail saat sudah ada pemeriksaan', async () => {
    const pemeriksaanDes = {
      id: 22,
      warga_id: 2,
      periode_bulan: 12,
      periode_tahun: 2026,
      tanggal_periksa: '2026-12-10',
      bb: 12.4,
      tb: 88,
      lingkar_kepala: 48.2,
      lila: 16.4,
      lingkar_pinggang: null,
      sistolik: null,
      diastolik: null,
      imunisasi_diberikan: true,
      jenis_imunisasi: 'DPT Lanjutan',
      catatan: null,
      kader_nama: 'Lilis Suryani',
    };
    const pemeriksaanNov = {
      id: 21,
      warga_id: 2,
      periode_bulan: 11,
      periode_tahun: 2026,
      tanggal_periksa: '2026-11-10',
      bb: 12.0,
      tb: 87,
      lingkar_kepala: 48.0,
      lila: 16.2,
      lingkar_pinggang: null,
      sistolik: null,
      diastolik: null,
      imunisasi_diberikan: false,
      jenis_imunisasi: null,
      catatan: null,
      kader_nama: 'Lilis Suryani',
    };

    api.get.mockImplementation((url) => {
      if (url === '/warga/2') {
        return Promise.resolve({
          data: {
            warga: {
              id: 2,
              nik: '3578012345670002',
              nama: 'Budi Pratama',
              jenis_kelamin: 'L',
              tanggal_lahir: '2024-08-12',
              umur: { tahun: 2, bulan: 4, totalBulan: 28, label: '2 tahun 4 bulan' },
              kategori: 'bayi_balita',
              alamat: 'Jl. Made Tengah No. 1',
              rt: 2,
              rw: 3,
              nama_wali: 'Ibu Sari',
              sudah_diperiksa_bulan_ini: true,
              pemeriksaan_terakhir: pemeriksaanDes,
              pemeriksaan_bulan_ini: pemeriksaanDes,
            },
          },
        });
      }
      return Promise.resolve({
        data: {
          warga: { id: 2, nama: 'Budi Pratama', kategori: 'bayi_balita' },
          data: [pemeriksaanDes, pemeriksaanNov],
        },
      });
    });

    renderProfil('2');

    expect(await screen.findByText('Budi Pratama')).toBeInTheDocument();
    const btnLihatBulanIni = screen.getByRole('button', {
      name: 'Lihat Pemeriksaan Bulan Ini',
    });
    expect(btnLihatBulanIni).toBeInTheDocument();
    expect(
      screen.getByText('Berat badan naik 0,4 kg dibanding bulan lalu.')
    ).toBeInTheDocument();

    // Klik Lihat Pemeriksaan Bulan Ini membuka modal detail
    fireEvent.click(btnLihatBulanIni);
    const modal = await screen.findByRole('dialog');
    expect(modal).toBeInTheDocument();
    expect(within(modal).getByText(/DPT Lanjutan/i)).toBeInTheDocument();
    expect(within(modal).getByText('Hasil Pengukuran')).toBeInTheDocument();

    fireEvent.click(within(modal).getByRole('button', { name: 'Tutup' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
