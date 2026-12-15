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
                  nik: '3578010301220003',
                  kategori: 'bayi_balita',
                },
              },
            ],
            belum_hadir: [
              {
                id: 6,
                nama: 'Arka Pratama',
                nik: '3578010605240006',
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
    expect(state.isDemoFallback).toBe(false);
    expect(state.sudahDiperiksa).toHaveLength(1);
    expect(state.belumHadir).toHaveLength(1);
    expect(state.tahunan.total_warga_terdaftar).toBe(2);
  });

  it('menggunakan fallback data demo saat server offline', async () => {
    api.get.mockRejectedValue(new Error('Network Error'));

    const store = buatStore();
    await store
      .dispatch(fetchLogbookData({ bulan: 12, tahun: 2026, kategori: '' }))
      .unwrap();

    const state = store.getState().logbook;
    expect(state.listStatus).toBe('succeeded');
    expect(state.isDemoFallback).toBe(true);
    expect(state.sudahDiperiksa.length).toBeGreaterThan(0);
    expect(state.belumHadir.length).toBeGreaterThan(0);
    expect(state.tahunan.bulanan).toHaveLength(12);
  });
});
