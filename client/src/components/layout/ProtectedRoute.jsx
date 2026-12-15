import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Navigate, Outlet } from 'react-router-dom';
import { getCurrentUser } from '../../features/auth/authSlice';
import { Spinner } from '../ui';

/**
 * Pelindung rute privat: menunggu status inisialisasi autentikasi selesai,
 * lalu mengarahkan ke /login bila kader belum masuk.
 */
export function ProtectedRoute({ children }) {
  const dispatch = useDispatch();
  const { user, initialized } = useSelector((state) => state.auth);

  useEffect(() => {
    if (!initialized) {
      dispatch(getCurrentUser());
    }
  }, [dispatch, initialized]);

  if (!initialized) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream p-8">
        <Spinner label="Sedang memuat data…" />
      </div>
    );
  }

  if (!user || user.role !== 'kader') {
    return <Navigate to="/login" replace />;
  }

  return children || <Outlet />;
}

export default ProtectedRoute;
