import { configureStore } from '@reduxjs/toolkit';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import api from '../../../services/api';
import pemeriksaanReducer, {
  clearPemeriksaanMutation,
  createPemeriksaan,
} from '../pemeriksaanSlice';

vi.mock('../../../services/api', () => ({
  default: {
    get: vi.fn(),
    post: vi.fn(),
  },
}));

function buatStore() {
  return configureStore({
    reducer: {
      pemeriksaan: pemeriksaanReducer,
    },
  });
}

describe('features/pemeriksaan/pemeriksaanSlice', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('menyimpan pemeriksaan baru ke POST /api/pemeriksaan saat server online', async () => {
    api.post.mockResolvedValueOnce({
      data: {
        message: 'Data pemeriksaan berhasil disimpan.',
        data: { id: 99, warga_id: 3, bb: 12.6, tb: 88.5 },
        warnings: [],
      },
    });

    const store = buatStore();
    const res = await store
      .dispatch(createPemeriksaan({ warga_id: 3, bb: 12.6, tb: 88.5 }))
      .unwrap();

    expect(api.post).toHaveBeenCalledWith('/pemeriksaan', {
      warga_id: 3,
      bb: 12.6,
      tb: 88.5,
    });
    expect(res.isDemoFallback).toBe(false);
    expect(store.getState().pemeriksaan.mutationStatus).toBe('succeeded');
    expect(store.getState().pemeriksaan.lastSaved.id).toBe(99);
  });

  it('menjalankan fallback mode demo jika server offline dan menolak error validasi 422', async () => {
    api.post.mockRejectedValueOnce(new Error('Network Error'));

    const store = buatStore();
    const demoRes = await store
      .dispatch(createPemeriksaan({ warga_id: 6, bb: 11.5 }))
      .unwrap();

    expect(demoRes.isDemoFallback).toBe(true);
    expect(store.getState().pemeriksaan.isDemoSaved).toBe(true);

    store.dispatch(clearPemeriksaanMutation());
    expect(store.getState().pemeriksaan.mutationStatus).toBe('idle');

    api.post.mockRejectedValueOnce({
      response: {
        status: 422,
        data: {
          message: 'Data pemeriksaan belum valid.',
          errors: { bb: 'Berat Badan di luar rentang wajar.' },
        },
      },
    });

    let caught = null;
    try {
      await store.dispatch(createPemeriksaan({ warga_id: 6, bb: 999 })).unwrap();
    } catch (err) {
      caught = err;
    }

    expect(caught.status).toBe(422);
    expect(store.getState().pemeriksaan.mutationStatus).toBe('failed');
  });
});
