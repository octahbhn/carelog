import { configureStore } from '@reduxjs/toolkit';
import { fireEvent, render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import dashboardReducer from '../../features/dashboard/dashboardSlice';
import api from '../../services/api';
import BerandaPage from '../BerandaPage';

vi.mock('../../services/api', () => ({
  default: {
    get: vi.fn(),
  },
}));

function renderBeranda() {
  const store = configureStore({
    reducer: {
      dashboard: dashboardReducer,
    },
  });

  return render(
    <Provider store={store}>
      <MemoryRouter>
        <BerandaPage />
      </MemoryRouter>
    </Provider>
  );
}

describe('BerandaPage — Bagian Tableau Public', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    api.get.mockResolvedValue({ data: {} });
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('menampilkan kartu Prioritas Wilayah dengan penjelasan, tautan tab baru, dan iframe Tableau', async () => {
    renderBeranda();

    expect(
      screen.getByRole('heading', {
        name: 'Prioritas Wilayah untuk Digitalisasi Posyandu',
      })
    ).toBeInTheDocument();

    expect(
      screen.getByText(
        'Dashboard ini memakai data publik BPS dan Kemenkes per kabupaten/kota Jawa Timur, bukan data warga CareLog.'
      )
    ).toBeInTheDocument();

    const tautanBaru = screen.getByRole('link', { name: 'Buka di tab baru' });
    expect(tautanBaru).toHaveAttribute(
      'href',
      'https://public.tableau.com/shared/PGP6BWW8C?:display_count=n&:origin=viz_share_link'
    );
    expect(tautanBaru).toHaveAttribute('target', '_blank');

    expect(
      screen.getByText('Sedang memuat dashboard Tableau…')
    ).toBeInTheDocument();

    const iframe = screen.getByTitle(
      'Prioritas Wilayah untuk Digitalisasi Posyandu'
    );
    expect(iframe).toHaveAttribute(
      'src',
      'https://public.tableau.com/shared/PGP6BWW8C?:showVizHome=no&:embed=true'
    );

    fireEvent.load(iframe);
    expect(
      screen.queryByText('Sedang memuat dashboard Tableau…')
    ).not.toBeInTheDocument();

    expect(
      await screen.findByText('Aktivitas Pemeriksaan Terkini')
    ).toBeInTheDocument();
  });

  it('menampilkan pesan netral apabila VITE_TABLEAU_URL kosong', async () => {
    vi.stubEnv('VITE_TABLEAU_URL', '');
    renderBeranda();

    expect(
      screen.queryByTitle('Prioritas Wilayah untuk Digitalisasi Posyandu')
    ).not.toBeInTheDocument();
    expect(
      screen.getByText('Dashboard Tableau belum tersedia')
    ).toBeInTheDocument();

    expect(
      await screen.findByText('Aktivitas Pemeriksaan Terkini')
    ).toBeInTheDocument();
  });

  it('menampilkan PesanError jujur saat API ringkasan dashboard gagal tanpa fallback demo', async () => {
    api.get.mockRejectedValue(new Error('Network Error'));
    renderBeranda();

    expect(
      await screen.findByText('Gagal Memuat Ringkasan Dashboard')
    ).toBeInTheDocument();
    expect(screen.queryByText('Agus Setiawan')).not.toBeInTheDocument();
  });
});
