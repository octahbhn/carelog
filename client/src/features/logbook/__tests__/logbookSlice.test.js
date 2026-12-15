import { configureStore } from '@reduxjs/toolkit';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import api from '../../../services/api';
import logbookReducer, { fetchLogbookData } from '../logbookSlice';

vi.mock('../../../services/api', () => ({
  default: {
    get: vi.fn(),
  },
}));

function buatStore() {
  return configureStore({
    reducer: {
      logbook: logbookReducer,
    },
  });
}

describe('features/logbook/logbookSlice', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('memuat data logbook bulanan dan rekap tahunan dari backend API', async () => {
    api.get.mockImplementation((url) => {
      if (url === '/logbook') {
        return Promise.resolve({
          data: {
            periode: { bulan: 12, tahun: 2026, kategori: 'bayi_balita' },
            sudah_diperiksa: [
              {
                id: 10,
                warga_id: 3,
                tanggal_periksa: '2026-12-10',
                bb: 12.5,
                tb: 88,
                warga: {
                  id: 3,
                  nama: 'Nadia Putri',
                  nik: '3578••••••••0003',
                  kategori: 'bayi_balita',
                },
              },
            ],
            belum_hadir: [
              {
                id: 6,
                nama: 'Arka Pratama',
                nik: '3578••••••••0006',
                kategori: 'bayi_balita',
                alamat: 'Jl. Made Barat No. 4',
                rt: 1,
                rw: 3,
                nama_wali: 'Ibu Rina',
              },
            ],
          },
        });
      }
      return Promise.resolve({
        data: {
          tahun: 2026,
          kategori: 'bayi_balita',
          total_warga_terdaftar: 2,
          bulanan: [{ bulan: 12, jumlah_diperiksa: 1 }],
        },
      });
    });

    const store = buatStore();
    await store
      .dispatch(
        fetchLogbookData({ bulan: 12, tahun: 2026, kategori: 'bayi_balita' })
      )
      .unwrap();

    expect(api.get).toHaveBeenCalledWith('/logbook', {
      params: { bulan: 12, tahun: 2026, kategori: 'bayi_balita' },
    });
    expect(api.get).toHaveBeenCalledWith('/logbook/tahunan', {
      params: { tahun: 2026, kategori: 'bayi_balita' },
    });

    const state = store.getState().logbook;
    expect(state.listStatus).toBe('succeeded');
    expect(state.sudahDiperiksa).toHaveLength(1);
    expect(state.belumHadir).toHaveLength(1);
    expect(state.tahunan.total_warga_terdaftar).toBe(2);
  });

  it('menolak dan menyimpan status gagal tanpa data demo jika server bermasalah', async () => {
    api.get.mockRejectedValue(new Error('Network Error'));

    const store = buatStore();
    let caught = null;
    try {
      await store
        .dispatch(fetchLogbookData({ bulan: 12, tahun: 2026, kategori: '' }))
        .unwrap();
    } catch (err) {
      caught = err;
    }

    expect(caught?.message).toMatch(/Gagal memuat rekapitulasi logbook/i);
    const state = store.getState().logbook;
    expect(state.listStatus).toBe('failed');
    expect(state.sudahDiperiksa).toEqual([]);
    expect(state.belumHadir).toEqual([]);
    expect(state.error).toMatch(/Gagal memuat rekapitulasi logbook/i);
  });
});
