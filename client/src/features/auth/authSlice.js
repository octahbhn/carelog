import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../../services/api';

function extractErrorPayload(err, fallbackMessage) {
  const data = err?.response?.data;
  if (data && typeof data === 'object') {
    return {
      message: data.message || fallbackMessage,
      errors: data.errors || {},
    };
  }
  return {
    message: err?.message || fallbackMessage,
    errors: {},
  };
}

// Login kader menggunakan email & password; token disimpan otomatis oleh browser di HTTP-only cookie
export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async (credentials, { rejectWithValue }) => {
    try {
      const response = await api.post('/auth/login', credentials);
      return response.data.user;
    } catch (err) {
      return rejectWithValue(
        extractErrorPayload(err, 'Gagal masuk. Periksa kembali email dan kata sandi.')
      );
    }
  }
);

// Registrasi mandiri akun kader (role selalu ditetapkan sebagai kader oleh backend)
export const registerUser = createAsyncThunk(
  'auth/registerUser',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await api.post('/auth/register', payload);
      return response.data.user;
    } catch (err) {
      return rejectWithValue(
        extractErrorPayload(err, 'Gagal mendaftarkan akun kader. Periksa kembali isian Anda.')
      );
    }
  }
);

// Memulihkan sesi kader saat RootLayout pertama kali dimuat (POST /auth/me sesuai kontrak backend).
// condition mencegah pemanggilan ganda jika inisialisasi sudah berjalan atau selesai.
export const getCurrentUser = createAsyncThunk(
  'auth/getCurrentUser',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.post('/auth/me');
      return response.data.user;
    } catch (err) {
      return rejectWithValue(extractErrorPayload(err, 'Sesi belum aktif.'));
    }
  },
  {
    condition: (_, { getState }) => {
      const { auth } = getState();
      return !auth.initialized && auth.status !== 'loading';
    },
  }
);

export const logoutUser = createAsyncThunk(
  'auth/logoutUser',
  async (_, { rejectWithValue }) => {
    try {
      await api.post('/auth/logout');
      return true;
    } catch (err) {
      return rejectWithValue(extractErrorPayload(err, 'Gagal keluar dari sesi.'));
    }
  }
);

const initialState = {
  user: null,
  initialized: false,
  status: 'idle',
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearAuthError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Login
      .addCase(loginUser.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.user = action.payload;
        state.initialized = true;
        state.error = null;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || {
          message: 'Gagal masuk. Silakan coba lagi.',
          errors: {},
        };
      })
      // Register mandiri kader
      .addCase(registerUser.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.user = action.payload;
        state.initialized = true;
        state.error = null;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || {
          message: 'Gagal mendaftarkan akun. Silakan coba lagi.',
          errors: {},
        };
      })
      // Get Current User (bootstrap session)
      .addCase(getCurrentUser.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(getCurrentUser.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.user = action.payload;
        state.initialized = true;
        state.error = null;
      })
      .addCase(getCurrentUser.rejected, (state) => {
        // Belum login bukan kegagalan UI login; tandai inisialisasi selesai agar ProtectedRoute bisa redirect
        state.status = 'idle';
        state.user = null;
        state.initialized = true;
      })
      // Logout
      .addCase(logoutUser.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        state.status = 'idle';
        state.error = null;
        state.initialized = true;
      })
      .addCase(logoutUser.rejected, (state) => {
        state.user = null;
        state.status = 'idle';
        state.initialized = true;
      });
  },
});

export const { clearAuthError } = authSlice.actions;
export default authSlice.reducer;
