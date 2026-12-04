import { configureStore } from '@reduxjs/toolkit';
import { fireEvent, render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import authReducer from '../../features/auth/authSlice';
import dashboardReducer from '../../features/dashboard/dashboardSlice';
import { RootLayout } from '../RootLayout';

function renderRootLayout(preloadedAuth) {
  const store = configureStore({
    reducer: { auth: authReducer, dashboard: dashboardReducer },
    preloadedState: { auth: preloadedAuth },
  });

  return render(
    <Provider store={store}>
      <MemoryRouter initialEntries={['/']}>
        <Routes>
          <Route path="/login" element={<div>Halaman Login</div>} />
          <Route path="/" element={<RootLayout />}>
            <Route index element={<div>Konten Halaman</div>} />
          </Route>
        </Routes>
      </MemoryRouter>
    </Provider>
  );
}

describe('RootLayout', () => {
  it('menampilkan HeaderNav, konten Outlet, footer, dan dialog Panduan Bantuan Kader tanpa sidebar', () => {
    renderRootLayout({
      user: { id: 1, nama: 'Lilis Suryani', username: 'kader.rw03', role: 'kader' },
      initialized: true,
      status: 'succeeded',
      error: null,
    });

    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.queryByRole('complementary')).not.toBeInTheDocument();
    expect(screen.getByText('Konten Halaman')).toBeInTheDocument();
    expect(screen.getByText('CareLog Posyandu')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Panduan Bantuan Kader' }));
    expect(
      screen.getByText('Panduan Singkat Kader CareLog')
    ).toBeInTheDocument();
  });
});
