import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Navigate, Outlet, useNavigate } from 'react-router-dom';
import { getCurrentUser, logoutUser } from '../features/auth/authSlice';
import { SidebarKader } from '../components/layout/SidebarKader';
import { Spinner } from '../components/ui';

/**
 * Layout utama kader: Sidebar tetap 260 px + area konten krem maks 1200 px (padding 32 px).
 * Menginisialisasi sesi user melalui getCurrentUser sekali saat mount.
 */
export function RootLayout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, initialized, status } = useSelector((state) => state.auth);

  useEffect(() => {
    if (!initialized) {
      dispatch(getCurrentUser());
    }
  }, [dispatch, initialized]);

  const handleLogout = async () => {
    try {
      await dispatch(logoutUser()).unwrap();
    } catch {
      // Tetap arahkan ke halaman login meskipun request gagal
    } finally {
      navigate('/login', { replace: true });
    }
  };

  if (!initialized) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream p-8">
        <Spinner label="Sedang memuat data…" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen flex bg-cream text-ink">
      <SidebarKader
        user={user}
        onLogout={handleLogout}
        loggingOut={status === 'loading'}
      />

      <div className="flex-1 min-w-0 flex flex-col justify-between">
        <main className="w-full max-w-[1200px] mx-auto p-8 flex-1">
          <Outlet />
        </main>

        <footer className="border-t border-cream-dark bg-white/70 px-8 py-4 text-caption text-ink-soft">
          <div className="max-w-[1200px] mx-auto flex flex-wrap items-center justify-between gap-2">
            <span>CareLog Posyandu — RW 03 Kelurahan Made, Surabaya</span>
            <span>Pencatatan Pemeriksaan Kader</span>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default RootLayout;
