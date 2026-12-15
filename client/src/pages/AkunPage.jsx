import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { LogOut, UserCheck } from 'lucide-react';
import { logoutUser } from '../features/auth/authSlice';
import { Button, Chip, Kartu } from '../components/ui';

export function AkunPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, status } = useSelector((state) => state.auth);

  const handleLogout = async () => {
    try {
      await dispatch(logoutUser()).unwrap();
    } finally {
      navigate('/login', { replace: true });
    }
  };

  return (
    <div className="flex flex-col gap-6 max-w-2xl">
      <header>
        <h1 className="text-h1 font-bold text-primary">Akun Kader</h1>
        <p className="text-body text-ink-soft mt-1">
          Informasi akun kader Posyandu yang sedang masuk saat ini.
        </p>
      </header>

      <Kartu className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-4 border-b border-cream-dark pb-4">
          <h2 className="text-h2 font-semibold text-ink">{user?.nama || '-'}</h2>
          <Chip variant="sukses" icon={UserCheck}>
            Aktif
          </Chip>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-body">
          <div>
            <dt className="text-caption text-ink-soft">Email</dt>
            <dd className="font-semibold text-ink">{user?.email || '-'}</dd>
          </div>
          <div>
            <dt className="text-caption text-ink-soft">Peran</dt>
            <dd className="font-semibold text-ink capitalize">{user?.role || 'kader'}</dd>
          </div>
          <div>
            <dt className="text-caption text-ink-soft">Nama Pengguna</dt>
            <dd className="font-semibold text-ink">{user?.username || '-'}</dd>
          </div>
          <div>
            <dt className="text-caption text-ink-soft">Wilayah Posyandu</dt>
            <dd className="font-semibold text-ink">{user?.posyandu || '-'}</dd>
          </div>
        </dl>

        <div className="pt-2">
          <Button
            variant="danger"
            icon={LogOut}
            loading={status === 'loading'}
            onClick={handleLogout}
          >
            Keluar dari Akun
          </Button>
        </div>
      </Kartu>
    </div>
  );
}

export default AkunPage;
