import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../../services/api';

/**
 * Mengambil ringkasan bulan berjalan & daftar aktivitas pemeriksaan terkini
 * untuk halaman Dashboard Operasional.
 */
export const fetchDashboardRingkasan = createAsyncThunk(
  'dashboard/fetchRingkasan',
  async ({ bulan, tahun }, { rejectWithValue }) => {
    try {
      const [ringkasanRes, logbookRes] = await Promise.all([
        api.get('/dashboard/ringkasan', { params: { bulan, tahun } }),
        api.get('/logbook', { params: { bulan, tahun } }),
      ]);

      return {
        ringkasan: ringkasanRes.data,
        aktivitas: logbookRes.data?.sudah_diperiksa || [],
      };
    } catch (err) {
      const message =
        err?.response?.data?.message ||
        'Gagal memuat ringkasan Dashboard Operasional. Silakan coba lagi.';
      return rejectWithValue({ message });
    }
  }
);

const initialState = {
  ringkasan: null,
  aktivitas: [],
  status: 'idle',
  error: null,
};

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchDashboardRingkasan.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchDashboardRingkasan.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.ringkasan = action.payload.ringkasan;
        state.aktivitas = action.payload.aktivitas;
        state.error = null;
      })
      .addCase(fetchDashboardRingkasan.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload?.message || 'Gagal memuat data dashboard.';
      });
  },
});

export default dashboardSlice.reducer;
