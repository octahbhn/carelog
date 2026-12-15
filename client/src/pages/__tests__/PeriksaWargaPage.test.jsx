import { configureStore } from '@reduxjs/toolkit';
import { fireEvent, render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import pemeriksaanReducer from '../../features/pemeriksaan/pemeriksaanSlice';
import api from '../../services/api';
import PeriksaWargaPage from '../PeriksaWargaPage';

vi.mock('../../services/api', () => ({
  default: {
    get: vi.fn(),
    post: vi.fn(),
  },
}));

function renderPeriksa(wargaId = '6') {
  const store = configureStore({
    reducer: {
      pemeriksaan: pemeriksaanReducer,
    },
  });

  return render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[`/warga/${wargaId}/periksa`]}>
        <Routes>
          <Route path="/warga/:id/periksa" element={<PeriksaWargaPage />} />
          <Route path="/warga/:id" element={<div>Halaman Profil Warga</div>} />
          <Route path="/logbook" element={<div>Halaman Logbook Bulanan</div>} />
        </Routes>
      </MemoryRouter>
    </Provider>
  );
}

describe('PeriksaWargaPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('merender form dinamis bayi_balita, memvalidasi batas wajar & peringatan perubahan, lalu menyimpan 3 langkah', async () => {
    api.get.mockResolvedValueOnce({
      data: {
        warga: {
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
          sudah_diperiksa_bulan_ini: false,
          pemeriksaan_terakhir: { bb: 11.4, tb: 84 },
        },
      },
    });

    api.post.mockResolvedValueOnce({
      data: {
        message: 'Data pemeriksaan berhasil disimpan.',
        data: {
          id: 201,
          warga_id: 6,
          tanggal_periksa: '2026-12-15',
          bb: 18,
          tb: 85,
          lingkar_kepala: 48,
          lila: 15.5,
          imunisasi_diberikan: false,
        },
        warnings: [],
      },
    });

    renderPeriksa('6');

    expect(
      await screen.findByRole('heading', { name: 'Arka Pratama Putra' })
    ).toBeInTheDocument();
    expect(screen.getAllByText('3578••••••••0006').length).toBeGreaterThan(0);

    fireEvent.click(
      screen.getByRole('button', { name: 'Lanjut ke Pengukuran' })
    );

    expect(
      screen.getByRole('textbox', { name: /Lingkar Kepala/i })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('textbox', { name: /Tekanan Darah Sistolik/i })
    ).not.toBeInTheDocument();

    fireEvent.change(screen.getByRole('textbox', { name: /Berat Badan/i }), {
      target: { value: '50' },
    });
    fireEvent.click(
      screen.getByRole('button', { name: 'Lanjut ke Ringkasan' })
    );
    expect(
      screen.getByText(/Berat Badan berada di luar batas wajar 2–25 kg/i)
    ).toBeInTheDocument();

    fireEvent.change(screen.getByRole('textbox', { name: /Berat Badan/i }), {
      target: { value: '18' },
    });
    fireEvent.change(
      screen.getByRole('textbox', { name: /Tinggi\/Panjang Badan/i }),
      {
        target: { value: '85' },
      }
    );
    fireEvent.change(
      screen.getByRole('textbox', { name: /Lingkar Kepala/i }),
      {
        target: { value: '48' },
      }
    );
    fireEvent.change(
      screen.getByRole('textbox', { name: /Lingkar Lengan Atas/i }),
      {
        target: { value: '15.5' },
      }
    );
    fireEvent.click(
      screen.getByRole('button', { name: 'Tidak diberikan bulan ini' })
    );

    fireEvent.click(
      screen.getByRole('button', { name: 'Lanjut ke Ringkasan' })
    );
    expect(
      screen.getByText('Perubahan Besar Terdeteksi dari Bulan Lalu')
    ).toBeInTheDocument();

    fireEvent.click(
      screen.getByLabelText(
        /Saya sudah memeriksa ulang dan memastikan angka di atas sudah benar/i
      )
    );
    fireEvent.click(
      screen.getByRole('button', { name: 'Lanjut ke Ringkasan' })
    );

    expect(
      screen.getByText('3. Ringkasan Hasil Pemeriksaan')
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Simpan Data' }));
    expect(await screen.findByRole('dialog')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Simpan' }));

    expect(
      await screen.findByText('Pemeriksaan Tersimpan')
    ).toBeInTheDocument();
    expect(screen.getByText('Perlu dicek ulang')).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Kembali ke Profil Warga' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Buka Logbook Bulanan' })
    ).toBeInTheDocument();
  });

  it('menampilkan field tekanan darah untuk lansia dari API dan menangani error 409 serta jaringan gagal tanpa fallback demo', async () => {
    api.get.mockRejectedValueOnce(new Error('Network Error'));

    renderPeriksa('9');
    expect(
      await screen.findByText('Gagal Memuat Data Warga')
    ).toBeInTheDocument();
    expect(screen.queryByText('Mbah Karso')).not.toBeInTheDocument();

    api.get.mockResolvedValueOnce({
      data: {
        warga: {
          id: 9,
          nik: '3578010902580009',
          nama: 'Mbah Karso',
          jenis_kelamin: 'L',
          tanggal_lahir: '1958-02-14',
          umur: { tahun: 68, bulan: 10, totalBulan: 826, label: '68 tahun' },
          kategori: 'lansia',
          alamat: 'Jl. Made Utara No. 8',
          rt: 4,
          rw: 3,
          nama_wali: null,
          sudah_diperiksa_bulan_ini: false,
          pemeriksaan_terakhir: null,
        },
      },
    });
    api.post.mockRejectedValueOnce({
      response: {
        status: 409,
        data: {
          message: 'Pemeriksaan bulan ini sudah tercatat.',
          errors: { periode: 'Satu warga hanya boleh memiliki satu catatan per bulan.' },
        },
      },
    });

    renderPeriksa('9');
    expect(
      await screen.findByRole('heading', { name: 'Mbah Karso' })
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Lanjut ke Pengukuran' }));
    expect(
      screen.getByRole('textbox', { name: /Tekanan Darah Sistolik/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('textbox', { name: /Tekanan Darah Diastolik/i })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('textbox', { name: /Lingkar Kepala/i })
    ).not.toBeInTheDocument();

    fireEvent.change(screen.getByRole('textbox', { name: /Berat Badan/i }), {
      target: { value: '55' },
    });
    fireEvent.change(screen.getByRole('textbox', { name: /Tinggi Badan/i }), {
      target: { value: '160' },
    });
    fireEvent.change(screen.getByRole('textbox', { name: /Lingkar Pinggang/i }), {
      target: { value: '82' },
    });
    fireEvent.change(screen.getByRole('textbox', { name: /Lingkar Lengan Atas/i }), {
      target: { value: '26' },
    });
    fireEvent.change(screen.getByRole('textbox', { name: /Tekanan Darah Sistolik/i }), {
      target: { value: '130' },
    });
    fireEvent.change(screen.getByRole('textbox', { name: /Tekanan Darah Diastolik/i }), {
      target: { value: '80' },
    });

    fireEvent.click(screen.getByRole('button', { name: 'Lanjut ke Ringkasan' }));
    fireEvent.click(screen.getByRole('button', { name: 'Simpan Data' }));
    fireEvent.click(await screen.findByRole('button', { name: 'Simpan' }));

    expect(
      await screen.findByText('Pemeriksaan bulan ini sudah tercatat.')
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Lihat Pemeriksaan Bulan Ini' })
    ).toBeInTheDocument();
  });
});
