import { configureStore } from '@reduxjs/toolkit';
import { describe, expect, it } from 'vitest';
import authReducer, { logoutUser } from '../authSlice';
import dashboardReducer from '../../dashboard/dashboardSlice';
import logbookReducer from '../../logbook/logbookSlice';
import pemeriksaanReducer from '../../pemeriksaan/pemeriksaanSlice';
import wargaReducer from '../../warga/wargaSlice';

describe('Reset Redux state saat logout', () => {
  it('mengembalikan seluruh slice fitur ke initialState saat logoutUser.fulfilled', () => {
    const store = configureStore({
      reducer: {
        auth: authReducer,
        dashboard: dashboardReducer,
        warga: wargaReducer,
        pemeriksaan: pemeriksaanReducer,
        logbook: logbookReducer,
      },
      preloadedState: {
        auth: {
          user: { id: 1, nama: 'Lilis Suryani', role: 'kader' },
          initialized: true,
          status: 'succeeded',
          error: null,
        },
        dashboard: {
          ringkasan: { total_warga: 30, sudah_diperiksa: 24, belum_diperiksa: 6 },
          aktivitas: [{ id: 1 }],
          status: 'succeeded',
          error: null,
        },
        warga: {
          list: [{ id: 1, nama: 'Arka' }],
          pagination: { page: 2, limit: 10, total: 30, totalPages: 3 },
          detail: { id: 1, nama: 'Arka' },
          listStatus: 'succeeded',
          detailStatus: 'succeeded',
          mutationStatus: 'succeeded',
          listError: null,
          detailError: null,
          mutationError: null,
        },
        pemeriksaan: {
          riwayat: [{ id: 10, bb: 10.5 }],
          wargaInfo: { id: 1, nama: 'Arka' },
          listStatus: 'succeeded',
          detailStatus: 'idle',
          mutationStatus: 'succeeded',
          error: null,
          mutationError: null,
          lastSaved: { id: 10 },
          lastWarnings: ['Berat badan naik'],
        },
        logbook: {
          periode: { bulan: 12, tahun: 2026, kategori: 'semua' },
          sudahDiperiksa: [{ id: 10 }],
          belumHadir: [{ id: 6 }],
          tahunan: {
            tahun: 2026,
            kategori: 'semua',
            total_warga_terdaftar: 2,
            bulanan: [{ bulan: 12, jumlah_diperiksa: 1 }],
          },
          listStatus: 'succeeded',
          error: null,
        },
      },
    });

    store.dispatch(logoutUser.fulfilled(true, 'req-1'));
    const state = store.getState();

    expect(state.auth.user).toBeNull();
    expect(state.dashboard.ringkasan).toBeNull();
    expect(state.dashboard.aktivitas).toEqual([]);
    expect(state.dashboard.status).toBe('idle');

    expect(state.warga.list).toEqual([]);
    expect(state.warga.detail).toBeNull();
    expect(state.warga.listStatus).toBe('idle');
    expect(state.warga.detailStatus).toBe('idle');

    expect(state.pemeriksaan.riwayat).toEqual([]);
    expect(state.pemeriksaan.wargaInfo).toBeNull();
    expect(state.pemeriksaan.lastSaved).toBeNull();
    expect(state.pemeriksaan.listStatus).toBe('idle');

    expect(state.logbook.sudahDiperiksa).toEqual([]);
    expect(state.logbook.belumHadir).toEqual([]);
    expect(state.logbook.periode).toBeNull();
    expect(state.logbook.listStatus).toBe('idle');
  });

  it('tetap mereset seluruh slice fitur bila logoutUser.rejected', () => {
    const store = configureStore({
      reducer: {
        auth: authReducer,
        dashboard: dashboardReducer,
        warga: wargaReducer,
        pemeriksaan: pemeriksaanReducer,
        logbook: logbookReducer,
      },
      preloadedState: {
        auth: {
          user: { id: 1, nama: 'Lilis Suryani', role: 'kader' },
          initialized: true,
          status: 'succeeded',
          error: null,
        },
        dashboard: {
          ringkasan: { total_warga: 10 },
          aktivitas: [{ id: 2 }],
          status: 'succeeded',
          error: null,
        },
        warga: {
          list: [{ id: 2 }],
          pagination: { page: 1, limit: 10, total: 1, totalPages: 1 },
          detail: { id: 2 },
          listStatus: 'succeeded',
          detailStatus: 'succeeded',
          mutationStatus: 'idle',
          listError: null,
          detailError: null,
          mutationError: null,
        },
        pemeriksaan: {
          riwayat: [{ id: 20 }],
          wargaInfo: { id: 2 },
          listStatus: 'succeeded',
          detailStatus: 'idle',
          mutationStatus: 'idle',
          error: null,
          mutationError: null,
          lastSaved: null,
          lastWarnings: [],
        },
        logbook: {
          periode: { bulan: 12, tahun: 2026 },
          sudahDiperiksa: [{ id: 20 }],
          belumHadir: [{ id: 3 }],
          tahunan: { tahun: 2026, kategori: 'semua', total_warga_terdaftar: 2, bulanan: [] },
          listStatus: 'succeeded',
          error: null,
        },
      },
    });

    store.dispatch(logoutUser.rejected(new Error('Network error'), 'req-2'));
    const state = store.getState();

    expect(state.auth.user).toBeNull();
    expect(state.dashboard.ringkasan).toBeNull();
    expect(state.warga.detail).toBeNull();
    expect(state.pemeriksaan.riwayat).toEqual([]);
    expect(state.logbook.sudahDiperiksa).toEqual([]);
  });
});
