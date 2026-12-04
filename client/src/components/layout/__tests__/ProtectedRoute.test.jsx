import { configureStore } from '@reduxjs/toolkit';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import authReducer from '../../../features/auth/authSlice';
import api from '../../../services/api';
import { ProtectedRoute } from '../ProtectedRoute';

function renderProtected(preloadedAuth) {
  const store = configureStore({
    reducer: { auth: authReducer },
    preloadedState: { auth: preloadedAuth },
  });

  return render(
    <Provider store={store}>
      <MemoryRouter initialEntries={['/warga']}>
        <Routes>
          <Route path="/login" element={<div>Halaman Login</div>} />
          <Route
            path="/warga"
            element={
              <ProtectedRoute>
                <div>Konten Privat Warga</div>
              </ProtectedRoute>
            }
          />
        </Routes>
      </MemoryRouter>
    </Provider>
  );
}

describe('ProtectedRoute', () => {
  it('menampilkan indikator memuat saat initialized bernilai false', () => {
    const postSpy = vi.spyOn(api, 'post').mockImplementation(() => new Promise(() => {}));

    renderProtected({
      user: null,
      initialized: false,
      status: 'idle',
      error: null,
    });

    expect(screen.getByText('Sedang memuat data…')).toBeInTheDocument();
    expect(postSpy).toHaveBeenCalledWith('/auth/me');
    postSpy.mockRestore();
  });

  it('mengarahkan ke /login saat initialized true dan user null', () => {
    renderProtected({
      user: null,
      initialized: true,
      status: 'idle',
      error: null,
    });

    expect(screen.getByText('Halaman Login')).toBeInTheDocument();
    expect(screen.queryByText('Konten Privat Warga')).not.toBeInTheDocument();
  });

  it('merender konten privat saat kader sudah masuk', () => {
    renderProtected({
      user: { id: 1, nama: 'Lilis Suryani', username: 'kader.rw03', role: 'kader' },
      initialized: true,
      status: 'succeeded',
      error: null,
    });

    expect(screen.getByText('Konten Privat Warga')).toBeInTheDocument();
  });
});
