import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../../services/api';
import { logoutUser } from '../auth/authSlice';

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
      };
    } catch (err) {
      const status = err?.response?.status;
      return rejectWithValue({
        status,
        message:
          err?.response?.data?.message ||
          'Gagal menyimpan data pemeriksaan ke server. Periksa koneksi dan isian Anda.',
        errors: err?.response?.data?.errors || {},
      });
    }
  }
);

const initialState = {
  riwayat: [],
  wargaInfo: null,
  lastSaved: null,
  lastWarnings: [],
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
      })
      .addCase(logoutUser.fulfilled, () => initialState)
      .addCase(logoutUser.rejected, () => initialState);
  },
});

export const { clearRiwayat, clearPemeriksaanMutation } =
  pemeriksaanSlice.actions;
export default pemeriksaanSlice.reducer;
