
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../../services/api';

// Data demo untuk kebutuhan deployment Frontend CareLog.
const DEMO_DASHBOARD = {
  ringkasan: {
    total_warga: 30,
    sudah_diperiksa: 21,
    belum_diperiksa: 9,
    per_kategori: [
      { kategori: 'bayi_balita', terdaftar: 8 },
      { kategori: 'remaja', terdaftar: 6 },
      { kategori: 'usia_produktif', terdaftar: 8 },
      { kategori: 'lansia', terdaftar: 8 },
    ],
  },

  aktivitas: [
    {
      id: 1,
      warga_id: 1,
      tanggal_periksa: '2026-12-10',
      created_at: '2026-12-10T12:47:00+07:00',
      bb: 62.5,
      tb: 160.5,
      sistolik: 115,
      diastolik: 80,
      lingkar_kepala: null,
      lingkar_pinggang: null,
      lila: null,
      catatan: '',
      warga: {
        nama: 'Agus Setiawan',
        nik: '3578010101850001',
        kategori: 'usia_produktif',
        umur: { label: '41 tahun' },
      },
    },
    {
      id: 2,
      warga_id: 2,
      tanggal_periksa: '2026-12-10',
      created_at: '2026-12-10T11:35:00+07:00',
      bb: 55.2,
      tb: 155,
      sistolik: 120,
      diastolik: 80,
      lingkar_kepala: null,
      lingkar_pinggang: 78,
      lila: null,
      catatan: '',
      warga: {
        nama: 'Siti Aminah',
        nik: '3578010202900002',
        kategori: 'usia_produktif',
        umur: { label: '36 tahun' },
      },
    },
    {
      id: 3,
      warga_id: 3,
      tanggal_periksa: '2026-12-10',
      created_at: '2026-12-10T10:20:00+07:00',
      bb: 12.5,
      tb: 88,
      sistolik: null,
      diastolik: null,
      lingkar_kepala: 48,
      lingkar_pinggang: null,
      lila: 15,
      catatan: '',
      warga: {
        nama: 'Nadia Putri',
        nik: '3578010301220003',
        kategori: 'bayi_balita',
        umur: { label: '4 tahun' },
      },
    },
    {
      id: 4,
      warga_id: 4,
      tanggal_periksa: '2026-12-09',
      created_at: '2026-12-09T09:15:00+07:00',
      bb: 48,
      tb: 158,
      sistolik: 110,
      diastolik: 70,
      lingkar_kepala: null,
      lingkar_pinggang: null,
      lila: null,
      catatan: '',
      warga: {
        nama: 'Dimas Pratama',
        nik: '3578010403050004',
        kategori: 'remaja',
        umur: { label: '21 tahun' },
      },
    },
    {
      id: 5,
      warga_id: 5,
      tanggal_periksa: '2026-12-09',
      created_at: '2026-12-09T08:45:00+07:00',
      bb: 58,
      tb: 150,
      sistolik: 130,
      diastolik: 80,
      lingkar_kepala: null,
      lingkar_pinggang: 85,
      lila: null,
      catatan: 'Perlu dicek ulang',
      warga: {
        nama: 'Sri Wahyuni',
        nik: '3578010502600005',
        kategori: 'lansia',
        umur: { label: '66 tahun' },
      },
    },
  ],
};

/**
 * Mengambil ringkasan bulan berjalan dan aktivitas pemeriksaan.
 * Jika backend tidak tersedia, gunakan data demo untuk tampilan Frontend.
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
    } catch {
      // Fallback khusus Mode Demo Frontend.
      return {
        ringkasan: DEMO_DASHBOARD.ringkasan,
        aktivitas: DEMO_DASHBOARD.aktivitas,
      };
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
      });
  },
});

export default dashboardSlice.reducer;
