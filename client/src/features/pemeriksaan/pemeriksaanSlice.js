import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../../services/api';

export const fetchRiwayat = createAsyncThunk(
  'pemeriksaan/fetchRiwayat',
  async (wargaId, { rejectWithValue }) => {
    try {
      const response = await api.get(`/warga/${wargaId}/pemeriksaan`);
      return response.data;
    } catch (err) {
      const message =
        err?.response?.data?.message ||
        'Gagal memuat riwayat pemeriksaan warga.';
      return rejectWithValue({ message });
    }
  }
);

export const createPemeriksaan = createAsyncThunk(
  'pemeriksaan/createPemeriksaan',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await api.post('/pemeriksaan', payload);
      return {
        data: response.data?.data || payload,
        warnings: response.data?.warnings || [],
        message:
          response.data?.message || 'Data pemeriksaan berhasil disimpan.',
        isDemoFallback: false,
      };
    } catch (err) {
      const status = err?.response?.status;
      if (status && status >= 400 && status < 500 && status !== 401) {
        return rejectWithValue({
          status,
          message:
            err?.response?.data?.message ||
            'Data pemeriksaan belum valid. Periksa kembali isian Anda.',
          errors: err?.response?.data?.errors || {},
        });
      }

      // Mode demo fallback saat backend/database offline agar simulasi tetap berjalan
      return {
        data: {
          id: Date.now(),
          ...payload,
          kader_nama: 'Lilis Suryani',
          created_at: new Date().toISOString(),
        },
        warnings: [],
        message:
          'Data pemeriksaan disimpan dalam mode pratinjau demo (server offline).',
        isDemoFallback: true,
      };
    }
  }
);

const initialState = {
  riwayat: [],
  wargaInfo: null,
  lastSaved: null,
  lastWarnings: [],
  isDemoSaved: false,
  listStatus: 'idle',
  detailStatus: 'idle',
  mutationStatus: 'idle',
  error: null,
  mutationError: null,
};

const pemeriksaanSlice = createSlice({
  name: 'pemeriksaan',
  initialState,
  reducers: {
    clearRiwayat(state) {
      state.riwayat = [];
      state.wargaInfo = null;
      state.listStatus = 'idle';
      state.error = null;
    },
    clearPemeriksaanMutation(state) {
      state.mutationStatus = 'idle';
      state.mutationError = null;
      state.lastSaved = null;
      state.lastWarnings = [];
      state.isDemoSaved = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchRiwayat.pending, (state) => {
        state.listStatus = 'loading';
        state.error = null;
      })
      .addCase(fetchRiwayat.fulfilled, (state, action) => {
        state.listStatus = 'succeeded';
        state.riwayat = action.payload.data || [];
        state.wargaInfo = action.payload.warga || null;
        state.error = null;
      })
      .addCase(fetchRiwayat.rejected, (state, action) => {
        state.listStatus = 'failed';
        state.error =
          action.payload?.message || 'Gagal memuat riwayat pemeriksaan.';
      })
      .addCase(createPemeriksaan.pending, (state) => {
        state.mutationStatus = 'loading';
        state.mutationError = null;
      })
      .addCase(createPemeriksaan.fulfilled, (state, action) => {
        state.mutationStatus = 'succeeded';
        state.lastSaved = action.payload.data;
        state.lastWarnings = action.payload.warnings || [];
        state.isDemoSaved = Boolean(action.payload.isDemoFallback);
        state.mutationError = null;
        if (action.payload.data) {
          state.riwayat.unshift(action.payload.data);
        }
      })
      .addCase(createPemeriksaan.rejected, (state, action) => {
        state.mutationStatus = 'failed';
        state.mutationError = action.payload || {
          message: 'Gagal menyimpan data pemeriksaan.',
          errors: {},
        };
      });
  },
});

export const { clearRiwayat, clearPemeriksaanMutation } =
  pemeriksaanSlice.actions;
export default pemeriksaanSlice.reducer;
