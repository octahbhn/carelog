import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../../services/api';
import { logoutUser } from '../auth/authSlice';

export const fetchLogbookData = createAsyncThunk(
  'logbook/fetchData',
  async ({ bulan, tahun, kategori = '' }, { rejectWithValue }) => {
    try {
      const paramsBulanan = { bulan, tahun };
      const paramsTahunan = { tahun };
      if (kategori) {
        paramsBulanan.kategori = kategori;
        paramsTahunan.kategori = kategori;
      }

      const [logbookRes, tahunanRes] = await Promise.all([
        api.get('/logbook', { params: paramsBulanan }),
        api.get('/logbook/tahunan', { params: paramsTahunan }),
      ]);

      return {
        periode: logbookRes.data?.periode || {
          bulan,
          tahun,
          kategori: kategori || 'semua',
        },
        sudah_diperiksa: logbookRes.data?.sudah_diperiksa || [],
        belum_hadir: logbookRes.data?.belum_hadir || [],
        tahunan: tahunanRes.data || {
          tahun,
          kategori: kategori || 'semua',
          total_warga_terdaftar: 0,
          bulanan: [],
        },
      };
    } catch (err) {
      return rejectWithValue({
        message:
          err?.response?.data?.message ||
          'Gagal memuat rekapitulasi logbook dari server. Periksa koneksi Anda dan coba lagi.',
      });
    }
  }
);

const initialState = {
  periode: null,
  sudahDiperiksa: [],
  belumHadir: [],
  tahunan: {
    tahun: null,
    kategori: 'semua',
    total_warga_terdaftar: 0,
    bulanan: [],
  },
  listStatus: 'idle',
  error: null,
};

const logbookSlice = createSlice({
  name: 'logbook',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchLogbookData.pending, (state) => {
        state.listStatus = 'loading';
        state.error = null;
      })
      .addCase(fetchLogbookData.fulfilled, (state, action) => {
        state.listStatus = 'succeeded';
        state.periode = action.payload.periode;
        state.sudahDiperiksa = action.payload.sudah_diperiksa;
        state.belumHadir = action.payload.belum_hadir;
        state.tahunan = action.payload.tahunan;
        state.error = null;
      })
      .addCase(fetchLogbookData.rejected, (state, action) => {
        state.listStatus = 'failed';
        state.error =
          action.payload?.message || 'Gagal memuat rekapitulasi logbook.';
      })
      .addCase(logoutUser.fulfilled, () => initialState)
      .addCase(logoutUser.rejected, () => initialState);
  },
});

export default logbookSlice.reducer;
