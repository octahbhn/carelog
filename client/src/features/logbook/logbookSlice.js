import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../../services/api';

// Data demo fallback saat backend/database offline (konsisten dengan DEMO_DASHBOARD di dashboardSlice.js)
const DEMO_SUDAH_DIPERIKSA = [
  {
    id: 1,
    warga_id: 1,
    periode_bulan: 12,
    periode_tahun: 2026,
    tanggal_periksa: '2026-12-10',
    bb: 62.5,
    tb: 160.5,
    sistolik: 115,
    diastolik: 80,
    lingkar_kepala: null,
    lingkar_pinggang: 80,
    lila: 28,
    catatan: '',
    warga: {
      id: 1,
      nama: 'Agus Setiawan',
      nik: '3578010101850001',
      kategori: 'usia_produktif',
      umur: { tahun: 41, bulan: 0, totalBulan: 492, label: '41 tahun' },
      rt: 1,
      rw: 3,
    },
  },
  {
    id: 2,
    warga_id: 2,
    periode_bulan: 12,
    periode_tahun: 2026,
    tanggal_periksa: '2026-12-10',
    bb: 55.2,
    tb: 155,
    sistolik: 120,
    diastolik: 80,
    lingkar_kepala: null,
    lingkar_pinggang: 78,
    lila: 26,
    catatan: '',
    warga: {
      id: 2,
      nama: 'Siti Aminah',
      nik: '3578010202900002',
      kategori: 'usia_produktif',
      umur: { tahun: 36, bulan: 0, totalBulan: 432, label: '36 tahun' },
      rt: 2,
      rw: 3,
    },
  },
  {
    id: 3,
    warga_id: 3,
    periode_bulan: 12,
    periode_tahun: 2026,
    tanggal_periksa: '2026-12-10',
    bb: 12.5,
    tb: 88,
    sistolik: null,
    diastolik: null,
    lingkar_kepala: 48,
    lingkar_pinggang: null,
    lila: 15,
    catatan: '',
    warga: {
      id: 3,
      nama: 'Nadia Putri',
      nik: '3578010301220003',
      kategori: 'bayi_balita',
      umur: { tahun: 4, bulan: 2, totalBulan: 50, label: '4 tahun 2 bulan' },
      rt: 1,
      rw: 3,
    },
  },
  {
    id: 4,
    warga_id: 4,
    periode_bulan: 12,
    periode_tahun: 2026,
    tanggal_periksa: '2026-12-09',
    bb: 48,
    tb: 158,
    sistolik: null,
    diastolik: null,
    lingkar_kepala: null,
    lingkar_pinggang: 68,
    lila: 23,
    catatan: '',
    warga: {
      id: 4,
      nama: 'Dimas Pratama',
      nik: '3578010403100004',
      kategori: 'remaja',
      umur: { tahun: 16, bulan: 0, totalBulan: 192, label: '16 tahun' },
      rt: 3,
      rw: 3,
    },
  },
  {
    id: 5,
    warga_id: 5,
    periode_bulan: 12,
    periode_tahun: 2026,
    tanggal_periksa: '2026-12-09',
    bb: 58,
    tb: 150,
    sistolik: 130,
    diastolik: 80,
    lingkar_kepala: null,
    lingkar_pinggang: 85,
    lila: 25,
    catatan: 'Perlu dicek ulang',
    warga: {
      id: 5,
      nama: 'Sri Wahyuni',
      nik: '3578010502600005',
      kategori: 'lansia',
      umur: { tahun: 66, bulan: 0, totalBulan: 792, label: '66 tahun' },
      rt: 2,
      rw: 3,
    },
  },
];

const DEMO_BELUM_HADIR = [
  {
    id: 6,
    nik: '3578010605240006',
    nama: 'Arka Pratama Putra',
    jenis_kelamin: 'L',
    tanggal_lahir: '2024-05-12',
    umur: { tahun: 2, bulan: 7, totalBulan: 31, label: '2 tahun 7 bulan' },
    kategori: 'bayi_balita',
    alamat: 'Jl. Made Barat No. 4',
    rt: 1,
    rw: 3,
    nama_wali: 'Ibu Rina Kusuma',
  },
  {
    id: 7,
    nik: '3578010709110007',
    nama: 'Ayu Lestari',
    jenis_kelamin: 'P',
    tanggal_lahir: '2011-09-09',
    umur: { tahun: 15, bulan: 3, totalBulan: 183, label: '15 tahun 3 bulan' },
    kategori: 'remaja',
    alamat: 'Jl. Made Selatan No. 15',
    rt: 2,
    rw: 3,
    nama_wali: null,
  },
  {
    id: 8,
    nik: '3578010804880008',
    nama: 'Dwi Prasetyo',
    jenis_kelamin: 'L',
    tanggal_lahir: '1988-04-12',
    umur: { tahun: 38, bulan: 8, totalBulan: 464, label: '38 tahun 8 bulan' },
    kategori: 'usia_produktif',
    alamat: 'Jl. Made Tengah No. 11',
    rt: 3,
    rw: 3,
    nama_wali: null,
  },
  {
    id: 9,
    nik: '3578010902580009',
    nama: 'Mbah Karso',
    jenis_kelamin: 'L',
    tanggal_lahir: '1958-02-14',
    umur: { tahun: 68, bulan: 10, totalBulan: 826, label: '68 tahun 10 bulan' },
    kategori: 'lansia',
    alamat: 'Jl. Made Utara No. 8',
    rt: 4,
    rw: 3,
    nama_wali: null,
  },
];

const DEMO_BULANAN_DASAR = [4, 5, 6, 5, 7, 6, 8, 7, 8, 6, 7, 5];

function buatDemoLogbook({ bulan, tahun, kategori }) {
  const filterKat = (itemKategori) => !kategori || itemKategori === kategori;
  const sudah = DEMO_SUDAH_DIPERIKSA.filter((item) =>
    filterKat(item.warga?.kategori)
  ).map((item) => ({
    ...item,
    periode_bulan: bulan,
    periode_tahun: tahun,
    tanggal_periksa: `${tahun}-${String(bulan).padStart(2, '0')}-${String(
      item.tanggal_periksa
    ).slice(8, 10)}`,
  }));

  const belum = DEMO_BELUM_HADIR.filter((item) => filterKat(item.kategori));

  const pembagiKategori = kategori ? 4 : 1;
  const faktorTahun = tahun === 2025 ? 0.8 : 1;
  const bulanan = DEMO_BULANAN_DASAR.map((jumlah, idx) => {
    const bulanKe = idx + 1;
    if (bulanKe === bulan) {
      return { bulan: bulanKe, jumlah_diperiksa: sudah.length };
    }
    return {
      bulan: bulanKe,
      jumlah_diperiksa: Math.max(
        1,
        Math.round((jumlah * faktorTahun) / pembagiKategori)
      ),
    };
  });

  return {
    periode: { bulan, tahun, kategori: kategori || 'semua' },
    sudah_diperiksa: sudah,
    belum_hadir: belum,
    tahunan: {
      tahun,
      kategori: kategori || 'semua',
      total_warga_terdaftar: sudah.length + belum.length,
      bulanan,
    },
    isDemoFallback: true,
  };
}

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
        isDemoFallback: false,
      };
    } catch (err) {
      const status = err?.response?.status;
      if (status && status >= 400 && status < 500 && status !== 401) {
        return rejectWithValue({
          message:
            err?.response?.data?.message ||
            'Parameter filter logbook tidak valid.',
        });
      }

      // Mode demo fallback saat backend/database offline
      return buatDemoLogbook({ bulan, tahun, kategori });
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
  isDemoFallback: false,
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
        state.isDemoFallback = Boolean(action.payload.isDemoFallback);
        state.error = null;
      })
      .addCase(fetchLogbookData.rejected, (state, action) => {
        state.listStatus = 'failed';
        state.error =
          action.payload?.message || 'Gagal memuat rekapitulasi logbook.';
      });
  },
});

export default logbookSlice.reducer;
