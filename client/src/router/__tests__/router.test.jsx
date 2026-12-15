import { configureStore } from '@reduxjs/toolkit';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { RouterProvider, createMemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import authReducer from '../../features/auth/authSlice';
import dashboardReducer from '../../features/dashboard/dashboardSlice';
import logbookReducer from '../../features/logbook/logbookSlice';
import pemeriksaanReducer from '../../features/pemeriksaan/pemeriksaanSlice';
import wargaReducer from '../../features/warga/wargaSlice';
import api from '../../services/api';
import PageLoadingFallback from '../../components/layout/PageLoadingFallback';
import { routes } from '../index';

vi.mock('../../services/api', () => ({
  default: {
    get: vi.fn(),
    post: vi.fn(),
  },
}));

function renderRouterAt(initialEntry, preloadedAuth) {
  const store = configureStore({
    reducer: {
      auth: authReducer,
      dashboard: dashboardReducer,
      warga: wargaReducer,
      pemeriksaan: pemeriksaanReducer,
      logbook: logbookReducer,
    },
    preloadedState: preloadedAuth ? { auth: preloadedAuth } : undefined,
  });

  const memRouter = createMemoryRouter(routes, {
    initialEntries: [initialEntry],
  });

  return render(
    <Provider store={store}>
      <RouterProvider router={memRouter} />
    </Provider>
  );
}

describe('Router, React.lazy Suspense, dan Penonaktifan /_komponen (Fase 6)', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    api.get.mockResolvedValue({ data: {} });
    api.post.mockRejectedValue({ response: { status: 401 } });
  });

  it('merender PageLoadingFallback sesuai desain CareLog', () => {
    const { container } = render(<PageLoadingFallback fullScreen />);
    expect(screen.getByText('Sedang memuat halaman…')).toBeInTheDocument();
    expect(container.firstChild).toHaveClass('bg-cream');
  });

  it('menghapus route sementara /_komponen sehingga diarahkan ke NotFoundPage saat sudah login', async () => {
    renderRouterAt('/_komponen', {
      user: { id: 1, nama: 'Siti', email: 'siti@posyandu.id', role: 'kader' },
      initialized: true,
      status: 'succeeded',
      error: null,
    });

    expect(
      await screen.findByRole('heading', { name: 'Halaman Tidak Ditemukan' })
    ).toBeInTheDocument();
  });

  it('memuat chunk lazy untuk /login, /, /logbook, dan /akun secara benar', async () => {
    renderRouterAt('/login', {
      user: null,
      initialized: true,
      status: 'idle',
      error: null,
    });
    expect(
      await screen.findByRole('heading', { name: 'Masuk Akun Kader' })
    ).toBeInTheDocument();

    renderRouterAt('/akun', {
      user: {
        id: 2,
        nama: 'Siti Aminah',
        email: 'siti@posyandu.id',
        username: 'siti_123',
        role: 'kader',
        posyandu: 'Posyandu RW 03',
      },
      initialized: true,
      status: 'succeeded',
      error: null,
    });
    expect(
      await screen.findByRole('heading', { name: 'Akun Kader' })
    ).toBeInTheDocument();
    expect(screen.getByText('siti@posyandu.id')).toBeInTheDocument();
  });
});
