import { configureStore } from '@reduxjs/toolkit';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import api from '../../../services/api';
import wargaReducer, {
  clearWargaDetail,
  clearWargaMutationError,
  createWarga,
  fetchWarga,
  fetchWargaById,
} from '../wargaSlice';

vi.mock('../../../services/api', () => ({
  default: {
    get: vi.fn(),
    post: vi.fn(),
  },
}));

function buatStore() {
  return configureStore({
    reducer: {
      warga: wargaReducer,
    },
  });
}

describe('features/warga/wargaSlice', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('memuat daftar warga dengan filter q, kategori, dan pagination ke listStatus', async () => {
    const mockResponse = {
      data: {
        data: [{ id: 1, nama: 'Budi Santoso', sudah_diperiksa_bulan_ini: true }],
        pagination: { page: 2, limit: 10, total: 15, totalPages: 2 },
      },
    };
    api.get.mockResolvedValueOnce(mockResponse);

    const store = buatStore();
    const hasil = await store
      .dispatch(fetchWarga({ q: 'Budi', kategori: 'bayi_balita', page: 2, limit: 10 }))
      .unwrap();

    expect(api.get).toHaveBeenCalledWith('/warga', {
      params: { q: 'Budi', kategori: 'bayi_balita', page: 2, limit: 10 },
    });
    expect(hasil.data).toHaveLength(1);
    const state = store.getState().warga;
    expect(state.listStatus).toBe('succeeded');
    expect(state.detailStatus).toBe('idle');
    expect(state.mutationStatus).toBe('idle');
    expect(state.pagination.page).toBe(2);
  });

  it('memuat detail profil warga melalui fetchWargaById', async () => {
    api.get.mockResolvedValueOnce({
      data: {
        warga: {
          id: 5,
          nama: 'Siti Aminah',
          sudah_diperiksa_bulan_ini: false,
        },
      },
    });

    const store = buatStore();
    const warga = await store.dispatch(fetchWargaById(5)).unwrap();

    expect(api.get).toHaveBeenCalledWith('/warga/5');
    expect(warga.nama).toBe('Siti Aminah');
    expect(store.getState().warga.detailStatus).toBe('succeeded');
    expect(store.getState().warga.detail.id).toBe(5);
  });

  it('meneruskan message, errors, dan existingWarga saat createWarga gagal 409 duplikasi NIK', async () => {
    api.post.mockRejectedValueOnce({
      response: {
        status: 409,
        data: {
          message: 'NIK ini sudah terdaftar atas nama Budi Santoso.',
          errors: { nik: 'NIK ini sudah terdaftar atas nama Budi Santoso.' },
          existingWarga: { id: 1, nama: 'Budi Santoso' },
        },
      },
    });

    const store = buatStore();
    let errorTertangkap = null;
    try {
      await store.dispatch(createWarga({ nik: '3578012345670001' })).unwrap();
    } catch (err) {
      errorTertangkap = err;
    }

    expect(errorTertangkap).toEqual({
      message: 'NIK ini sudah terdaftar atas nama Budi Santoso.',
      errors: { nik: 'NIK ini sudah terdaftar atas nama Budi Santoso.' },
      existingWarga: { id: 1, nama: 'Budi Santoso' },
    });
    const state = store.getState().warga;
    expect(state.mutationStatus).toBe('failed');
    expect(state.mutationError.existingWarga).toEqual({ id: 1, nama: 'Budi Santoso' });

    store.dispatch(clearWargaMutationError());
    expect(store.getState().warga.mutationError).toBeNull();
    expect(store.getState().warga.mutationStatus).toBe('idle');
  });

  it('mereset detail warga dengan clearWargaDetail', async () => {
    api.get.mockResolvedValueOnce({ data: { warga: { id: 3, nama: 'Ani' } } });
    const store = buatStore();
    await store.dispatch(fetchWargaById(3)).unwrap();
    store.dispatch(clearWargaDetail());

    expect(store.getState().warga.detail).toBeNull();
    expect(store.getState().warga.detailStatus).toBe('idle');
  });
});
