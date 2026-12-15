import { Suspense, createElement } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import RouteErrorFallback from '../ErrorBoundary';
import PageLoadingFallback from '../components/layout/PageLoadingFallback';
import ProtectedRoute from '../components/layout/ProtectedRoute';
import RootLayout from '../layouts/RootLayout';
import {
  AkunPage,
  BerandaPage,
  CariWargaPage,
  LogbookPage,
  LoginPage,
  NotFoundPage,
  PeriksaWargaPage,
  ProfilWargaPage,
  RegisterPage,
  RegistrasiWargaPage,
} from './lazyPages';

function withSuspense(Component, fullScreen = false) {
  return (
    <Suspense fallback={<PageLoadingFallback fullScreen={fullScreen} />}>
      {createElement(Component)}
    </Suspense>
  );
}

export const routes = [
  {
    path: '/login',
    element: withSuspense(LoginPage, true),
    errorElement: <RouteErrorFallback />,
  },
  {
    path: '/register',
    element: withSuspense(RegisterPage, true),
    errorElement: <RouteErrorFallback />,
  },
  {
    path: '/',
    element: (
      <ProtectedRoute>
        <RootLayout />
      </ProtectedRoute>
    ),
    errorElement: <RouteErrorFallback />,
    children: [
      { index: true, element: withSuspense(BerandaPage) },
      { path: 'warga', element: withSuspense(CariWargaPage) },
      { path: 'warga/baru', element: withSuspense(RegistrasiWargaPage) },
      { path: 'warga/:id', element: withSuspense(ProfilWargaPage) },
      { path: 'warga/:id/periksa', element: withSuspense(PeriksaWargaPage) },
      { path: 'logbook', element: withSuspense(LogbookPage) },
      { path: 'akun', element: withSuspense(AkunPage) },
      { path: '*', element: withSuspense(NotFoundPage) },
    ],
  },
  {
    path: '*',
    element: withSuspense(NotFoundPage, true),
    errorElement: <RouteErrorFallback />,
  },
];

export const router = createBrowserRouter(routes);

export default router;
