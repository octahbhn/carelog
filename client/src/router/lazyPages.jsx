import { lazy } from 'react';

export const LoginPage = lazy(() => import('../pages/LoginPage'));
export const RegisterPage = lazy(() => import('../pages/RegisterPage'));
export const BerandaPage = lazy(() => import('../pages/BerandaPage'));
export const CariWargaPage = lazy(() => import('../pages/CariWargaPage'));
export const RegistrasiWargaPage = lazy(() =>
  import('../pages/RegistrasiWargaPage')
);
export const ProfilWargaPage = lazy(() => import('../pages/ProfilWargaPage'));
export const PeriksaWargaPage = lazy(() => import('../pages/PeriksaWargaPage'));
export const LogbookPage = lazy(() => import('../pages/LogbookPage'));
export const AkunPage = lazy(() => import('../pages/AkunPage'));
export const NotFoundPage = lazy(() => import('../pages/NotFoundPage'));
