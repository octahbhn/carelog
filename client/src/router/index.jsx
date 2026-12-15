import { createBrowserRouter } from 'react-router-dom';
import RouteErrorFallback from '../ErrorBoundary';
import ProtectedRoute from '../components/layout/ProtectedRoute';
import RootLayout from '../layouts/RootLayout';
import AkunPage from '../pages/AkunPage';
import BerandaPage from '../pages/BerandaPage';
import CariWargaPage from '../pages/CariWargaPage';
import KomponenPreviewPage from '../pages/KomponenPreviewPage';
import LogbookPage from '../pages/LogbookPage';
import LoginPage from '../pages/LoginPage';
import NotFoundPage from '../pages/NotFoundPage';
import PeriksaWargaPage from '../pages/PeriksaWargaPage';
import ProfilWargaPage from '../pages/ProfilWargaPage';
import RegisterPage from '../pages/RegisterPage';
import RegistrasiWargaPage from '../pages/RegistrasiWargaPage';

export const router = createBrowserRouter([
  {
    path: '/login',
    element: <LoginPage />,
    errorElement: <RouteErrorFallback />,
  },
  {
    path: '/register',
    element: <RegisterPage />,
    errorElement: <RouteErrorFallback />,
  },
  {
    // Halaman uji internal sementara untuk pemeriksaan komponen UI (dihapus di Fase 6)
    path: '/_komponen',
    element: <KomponenPreviewPage />,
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
      { index: true, element: <BerandaPage /> },
      { path: 'warga', element: <CariWargaPage /> },
      { path: 'warga/baru', element: <RegistrasiWargaPage /> },
      { path: 'warga/:id', element: <ProfilWargaPage /> },
      { path: 'warga/:id/periksa', element: <PeriksaWargaPage /> },
      { path: 'logbook', element: <LogbookPage /> },
      { path: 'akun', element: <AkunPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
  {
    path: '*',
    element: <NotFoundPage />,
    errorElement: <RouteErrorFallback />,
  },
]);

export default router;
