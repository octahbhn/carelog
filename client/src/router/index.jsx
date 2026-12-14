
import { createBrowserRouter } from 'react-router-dom';
import RouteErrorFallback from '../ErrorBoundary';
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
import RegistrasiWargaPage from '../pages/RegistrasiWargaPage';

export const router = createBrowserRouter([
  {
    path: '/login',
    element: <LoginPage />,
    errorElement: <RouteErrorFallback />,
  },
  {
    path: '/_komponen',
    element: <KomponenPreviewPage />,
  },
  {
    path: '/',
    element: <RootLayout />,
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
  },
]);

export default router;
