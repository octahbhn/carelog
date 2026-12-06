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

const initialState = {
  riwayat: [],
  wargaInfo: null,
  listStatus: 'idle',
  detailStatus: 'idle',
  mutationStatus: 'idle',
  error: null,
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
        state.error = action.payload?.message || 'Gagal memuat riwayat pemeriksaan.';
      });
  },
});

export const { clearRiwayat } = pemeriksaanSlice.actions;
export default pemeriksaanSlice.reducer;
