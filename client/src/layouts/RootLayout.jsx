import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Navigate, Outlet, useNavigate } from 'react-router-dom';
import { getCurrentUser, logoutUser } from '../features/auth/authSlice';
import { HeaderNav } from '../components/layout/HeaderNav';
import { Dialog, Spinner } from '../components/ui';

/**
 * Layout utama kader sesuai AGENTS.md bagian E & frame Figma "Dashboard Operasional":
 * HeaderNav sticky di atas, area konten krem #F5EEDD maks 1200 px dengan padding horizontal 32 px,
 * dan footer ringkas di bawah.
 */
export function RootLayout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, initialized, status } = useSelector((state) => state.auth);
  const [panduanOpen, setPanduanOpen] = useState(false);

  useEffect(() => {
    if (!initialized) {
      dispatch(getCurrentUser());
    }
  }, [dispatch, initialized]);

  const handleLogout = async () => {
    try {
      await dispatch(logoutUser()).unwrap();
    } catch {
      // Tetap arahkan ke /login meskipun request gagal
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

  if (!user || user.role !== 'kader') {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-cream text-ink">
      <HeaderNav
        user={user}
        onLogout={handleLogout}
        loggingOut={status === 'loading'}
      />

      <main className="w-full max-w-[1200px] mx-auto px-8 py-8 flex-1">
        <Outlet />
      </main>

      <footer className="bg-white border-t border-cream-dark px-8 py-4 text-caption text-ink-soft">
        <div className="max-w-[1200px] mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-bold text-primary">CareLog Posyandu</span>
            <span aria-hidden="true">•</span>
            <span>
              Sistem Pencatatan Pemeriksaan Kesehatan Warga — Posyandu RW 03 Kelurahan Made, Surabaya
            </span>
          </div>

          <button
            type="button"
            onClick={() => setPanduanOpen(true)}
            className="text-primary font-semibold underline hover:text-primary-dark min-h-[48px] px-2 inline-flex items-center"
          >
            Panduan Bantuan Kader
          </button>
        </div>
      </footer>

      <Dialog
        open={panduanOpen}
        title="Panduan Singkat Kader CareLog"
        description="Ikuti tiga langkah berikut saat mencatat pemeriksaan bulanan Posyandu:"
        confirmLabel="Mengerti"
        cancelLabel="Tutup"
        onConfirm={() => setPanduanOpen(false)}
        onCancel={() => setPanduanOpen(false)}
      >
        <ol className="list-decimal pl-6 space-y-2 text-body text-ink">
          <li>
            Pilih <strong>Pencarian &amp; Registrasi</strong> untuk mencari warga berdasarkan NIK atau nama.
          </li>
          <li>
            Bila warga belum terdaftar, pilih <strong>Daftarkan Warga Baru</strong> untuk menyimpan identitasnya satu kali saja.
          </li>
          <li>
            Buka profil warga dan isi <strong>Pemeriksaan Bulan Ini</strong>, lalu periksa ringkasan sebelum menekan Simpan.
          </li>
        </ol>
      </Dialog>
    </div>
  );
}

export default RootLayout;
