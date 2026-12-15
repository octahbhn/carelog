import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../../services/api';
import { logoutUser } from '../auth/authSlice';

/**
 * Mengambil ringkasan bulan berjalan dan aktivitas pemeriksaan terkini dari backend PostgreSQL.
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
      return rejectWithValue({
        message:
          err?.response?.data?.message ||
          'Gagal memuat ringkasan dashboard dari server. Periksa koneksi Anda dan coba lagi.',
      });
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
        state.error =
          action.payload?.message || 'Gagal memuat data dashboard.';
      })
      .addCase(logoutUser.fulfilled, () => initialState)
      .addCase(logoutUser.rejected, () => initialState);
  },
});

export default dashboardSlice.reducer;
