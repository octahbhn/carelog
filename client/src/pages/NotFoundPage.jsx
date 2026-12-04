import { useNavigate } from 'react-router-dom';
import { Compass, Home } from 'lucide-react';
import { KeadaanKosong } from '../components/ui';

/**
 * Halaman 404 ramah sesuai DESIGN §11:
 * "Halaman tidak ditemukan. Silakan kembali ke Beranda."
 */
export function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="py-12 max-w-xl mx-auto">
      <h1 className="text-h1 font-bold text-primary mb-6 text-center">
        Halaman Tidak Ditemukan
      </h1>
      <KeadaanKosong
        icon={Compass}
        title="Halaman tidak ditemukan"
        description="Halaman tidak ditemukan. Silakan kembali ke Beranda."
        actionLabel="Kembali ke Beranda"
        actionIcon={Home}
        onAction={() => navigate('/')}
      />
    </div>
  );
}

export default NotFoundPage;
