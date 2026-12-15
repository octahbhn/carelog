import { configureStore } from '@reduxjs/toolkit';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ProtectedRoute } from '../../components/layout/ProtectedRoute';
import authReducer from '../../features/auth/authSlice';
import dashboardReducer from '../../features/dashboard/dashboardSlice';
import logbookReducer from '../../features/logbook/logbookSlice';
import pemeriksaanReducer from '../../features/pemeriksaan/pemeriksaanSlice';
import wargaReducer from '../../features/warga/wargaSlice';
import api from '../../services/api';
import AkunPage from '../AkunPage';
import LoginPage from '../LoginPage';
import RegisterPage from '../RegisterPage';

vi.mock('../../services/api', () => ({
  default: {
    post: vi.fn(),
    get: vi.fn(),
  },
}));

function renderAuthApp(initialEntry = '/login') {
  const store = configureStore({
    reducer: {
      auth: authReducer,
      dashboard: dashboardReducer,
      warga: wargaReducer,
      pemeriksaan: pemeriksaanReducer,
      logbook: logbookReducer,
    },
  });

  const view = render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[initialEntry]}>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <div>Halaman Dashboard Privat</div>
              </ProtectedRoute>
            }
          />
          <Route
            path="/akun"
            element={
              <ProtectedRoute>
                <AkunPage />
              </ProtectedRoute>
            }
          />
        </Routes>
      </MemoryRouter>
    </Provider>
  );

  return { store, ...view };
}

describe('Alur Autentikasi Kader (Login Email, Register Mandiri, ProtectedRoute, Akun, Logout)', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
  });

  it('mengarahkan pengguna belum masuk ke /login dan login email berhasil membuka rute privat tanpa JWT di localStorage', async () => {
    api.post.mockImplementation((url) => {
      if (url === '/auth/me') {
        return Promise.reject({ response: { status: 401, data: { message: 'Belum masuk' } } });
      }
      if (url === '/auth/login') {
        return Promise.resolve({
          data: {
            user: {
              id: 2,
              nama: 'Siti Aminah',
              email: 'siti@posyandu.id',
              username: 'siti_abc123',
              role: 'kader',
              posyandu: 'Posyandu RW 03 Kel. Made',
            },
          },
        });
      }
      return Promise.resolve({ data: {} });
    });

    renderAuthApp('/akun');

    expect(await screen.findByRole('heading', { name: 'Masuk Akun Kader' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Daftar Akun Kader' })).toHaveAttribute(
      'href',
      '/register'
    );

    fireEvent.change(screen.getByLabelText(/Email/i), { target: { value: 'bukan-email' } });
    fireEvent.change(screen.getByLabelText(/Kata Sandi/i), { target: { value: 'rahasia123' } });
    fireEvent.click(screen.getByRole('button', { name: 'Masuk' }));
    expect(screen.getByText(/Format email belum valid/i)).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Email/i), {
      target: { value: '  SITI@POSYANDU.ID ' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Masuk' }));

    await waitFor(() => {
      expect(api.post).toHaveBeenCalledWith('/auth/login', {
        email: 'siti@posyandu.id',
        password: 'rahasia123',
      });
    });

    expect(await screen.findByText('Halaman Dashboard Privat')).toBeInTheDocument();
    expect(localStorage.length).toBe(0);
  });

  it('menampilkan pesan kesalahan jelas saat login gagal (401)', async () => {
    api.post.mockImplementation((url) => {
      if (url === '/auth/me') {
        return Promise.reject({ response: { status: 401 } });
      }
      if (url === '/auth/login') {
        return Promise.reject({
          response: {
            status: 401,
            data: { message: 'Email atau kata sandi salah.' },
          },
        });
      }
      return Promise.resolve({ data: {} });
    });

    renderAuthApp('/login');

    expect(await screen.findByRole('heading', { name: 'Masuk Akun Kader' })).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText(/Email/i), {
      target: { value: 'siti@posyandu.id' },
    });
    fireEvent.change(screen.getByLabelText(/Kata Sandi/i), {
      target: { value: 'Salah123!' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Masuk' }));

    expect(await screen.findByText('Email atau kata sandi salah.')).toBeInTheDocument();
  });

  it('RegisterPage memvalidasi password, menangani email duplikat (409) & kode registrasi salah (403), lalu berhasil mendaftar', async () => {
    api.post.mockImplementation((url) => {
      if (url === '/auth/me') {
        return Promise.reject({ response: { status: 401 } });
      }
      if (url === '/auth/register') {
        return Promise.reject({
          response: {
            status: 403,
            data: {
              message: 'Kode registrasi Posyandu tidak valid.',
              errors: {
                kode_registrasi: 'Kode registrasi Posyandu tidak sesuai.',
              },
            },
          },
        });
      }
      return Promise.resolve({ data: {} });
    });

    renderAuthApp('/register');
    expect(await screen.findByRole('heading', { name: 'Daftar Akun Kader' })).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Nama Lengkap/i), { target: { value: 'Dewi' } });
    fireEvent.change(screen.getByLabelText(/^Email/i), { target: { value: 'dewi@posyandu.id' } });
    fireEvent.change(screen.getByLabelText(/Kode Registrasi Posyandu/i), {
      target: { value: 'KODE-SALAH' },
    });
    fireEvent.change(screen.getByLabelText(/^Kata Sandi/i), { target: { value: '12345' } });
    fireEvent.change(screen.getByLabelText(/Konfirmasi Kata Sandi/i), {
      target: { value: '99999' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Daftar Akun Kader' }));

    expect(screen.getByText(/Kata sandi minimal 8 karakter/i)).toBeInTheDocument();
    expect(screen.getByText(/Konfirmasi kata sandi belum sama/i)).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/^Kata Sandi/i), {
      target: { value: 'SandiKuat2026!' },
    });
    fireEvent.change(screen.getByLabelText(/Konfirmasi Kata Sandi/i), {
      target: { value: 'SandiKuat2026!' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Daftar Akun Kader' }));

    expect(
      await screen.findByText('Kode registrasi Posyandu tidak valid.')
    ).toBeInTheDocument();

    api.post.mockImplementationOnce(() =>
      Promise.reject({
        response: {
          status: 409,
          data: {
            message: 'Email sudah terdaftar.',
            errors: { email: 'Email ini sudah digunakan oleh akun kader lain.' },
          },
        },
      })
    );
    fireEvent.click(screen.getByRole('button', { name: 'Daftar Akun Kader' }));
    expect(await screen.findByText('Email sudah terdaftar.')).toBeInTheDocument();

    api.post.mockImplementationOnce((url, payload) => {
      expect(url).toBe('/auth/register');
      expect(payload).not.toHaveProperty('role');
      return Promise.resolve({
        data: {
          user: {
            id: 7,
            nama: 'Dewi',
            email: 'dewi@posyandu.id',
            username: 'dewi_7788aa',
            role: 'kader',
            posyandu: 'Posyandu RW 03 Kel. Made',
          },
        },
      });
    });

    fireEvent.change(screen.getByLabelText(/Kode Registrasi Posyandu/i), {
      target: { value: 'KODE-VALID' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Daftar Akun Kader' }));

    expect(await screen.findByText('Halaman Dashboard Privat')).toBeInTheDocument();
    expect(localStorage.length).toBe(0);
  });

  it('menampilkan email di AkunPage dan mengarahkan kembali ke /login setelah Keluar dari Akun', async () => {
    api.post.mockImplementation((url) => {
      if (url === '/auth/me') {
        return Promise.resolve({
          data: {
            user: {
              id: 2,
              nama: 'Siti Aminah',
              email: 'siti@posyandu.id',
              username: 'siti_abc123',
              role: 'kader',
              posyandu: 'Posyandu RW 03 Kel. Made',
            },
          },
        });
      }
      if (url === '/auth/logout') {
        return Promise.resolve({ data: { message: 'Berhasil keluar.' } });
      }
      return Promise.resolve({ data: {} });
    });

    renderAuthApp('/akun');

    expect(await screen.findByText('siti@posyandu.id')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Keluar dari Akun' }));

    expect(await screen.findByRole('heading', { name: 'Masuk Akun Kader' })).toBeInTheDocument();
  });
});
