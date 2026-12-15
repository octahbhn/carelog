import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../../services/api';
import { logoutUser } from '../auth/authSlice';

function extractErrorPayload(err, fallbackMessage) {
  const data = err?.response?.data;
  if (data && typeof data === 'object') {
    return {
      message: data.message || fallbackMessage,
      errors: data.errors || {},
      existingWarga: data.existingWarga || null,
    };
  }
  return {
    message: err?.message || fallbackMessage,
    errors: {},
    existingWarga: null,
  };
}

export const fetchWarga = createAsyncThunk(
  'warga/fetchWarga',
  async ({ q = '', kategori = '', page = 1, limit = 10 } = {}, { rejectWithValue }) => {
    try {
      const params = { page, limit };
      if (q) params.q = q;
      if (kategori) params.kategori = kategori;
      const response = await api.get('/warga', { params });
      return response.data;
    } catch (err) {
      return rejectWithValue(
        extractErrorPayload(err, 'Gagal memuat daftar warga. Silakan coba lagi.')
      );
    }
  }
);

export const fetchWargaById = createAsyncThunk(
  'warga/fetchWargaById',
  async (id, { rejectWithValue }) => {
    try {
      const response = await api.get(`/warga/${id}`);
      return response.data.warga;
    } catch (err) {
      return rejectWithValue(
        extractErrorPayload(err, 'Gagal memuat profil warga.')
      );
    }
  }
);

export const createWarga = createAsyncThunk(
  'warga/createWarga',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await api.post('/warga', payload);
      return response.data.warga;
    } catch (err) {
      return rejectWithValue(
        extractErrorPayload(err, 'Gagal menyimpan data warga baru.')
      );
    }
  }
);

const initialState = {
  list: [],
  pagination: { page: 1, limit: 10, total: 0, totalPages: 1 },
  detail: null,
  listStatus: 'idle',
  detailStatus: 'idle',
  mutationStatus: 'idle',
  listError: null,
  detailError: null,
  mutationError: null,
};

const wargaSlice = createSlice({
  name: 'warga',
  initialState,
  reducers: {
    clearWargaMutationError(state) {
      state.mutationError = null;
      state.mutationStatus = 'idle';
    },
    clearWargaDetail(state) {
      state.detail = null;
      state.detailStatus = 'idle';
      state.detailError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // List warga
      .addCase(fetchWarga.pending, (state) => {
        state.listStatus = 'loading';
        state.listError = null;
      })
      .addCase(fetchWarga.fulfilled, (state, action) => {
        state.listStatus = 'succeeded';
        state.list = action.payload.data || [];
        state.pagination = action.payload.pagination || initialState.pagination;
        state.listError = null;
      })
      .addCase(fetchWarga.rejected, (state, action) => {
        state.listStatus = 'failed';
        state.listError = action.payload?.message || 'Gagal memuat daftar warga.';
      })
      // Detail warga
      .addCase(fetchWargaById.pending, (state) => {
        state.detailStatus = 'loading';
        state.detailError = null;
      })
      .addCase(fetchWargaById.fulfilled, (state, action) => {
        state.detailStatus = 'succeeded';
        state.detail = action.payload;
        state.detailError = null;
      })
      .addCase(fetchWargaById.rejected, (state, action) => {
        state.detailStatus = 'failed';
        state.detailError = action.payload?.message || 'Gagal memuat profil warga.';
      })
      // Create warga
      .addCase(createWarga.pending, (state) => {
        state.mutationStatus = 'loading';
        state.mutationError = null;
      })
      .addCase(createWarga.fulfilled, (state, action) => {
        state.mutationStatus = 'succeeded';
        state.detail = action.payload;
        state.list.unshift(action.payload);
        state.mutationError = null;
      })
      .addCase(createWarga.rejected, (state, action) => {
        state.mutationStatus = 'failed';
        state.mutationError = action.payload || {
          message: 'Gagal mendaftarkan warga baru.',
          errors: {},
          existingWarga: null,
        };
      })
      .addCase(logoutUser.fulfilled, () => initialState)
      .addCase(logoutUser.rejected, () => initialState);
  },
});

export const { clearWargaMutationError, clearWargaDetail } = wargaSlice.actions;
export default wargaSlice.reducer;
