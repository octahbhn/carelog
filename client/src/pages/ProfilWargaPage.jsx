import { Link, useParams } from 'react-router-dom';
import { ClipboardPlus } from 'lucide-react';
import { Button, Chip, Kartu } from '../components/ui';

export function ProfilWargaPage() {
  const { id } = useParams();

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-h1 font-bold text-primary">Profil Warga</h1>
          <p className="text-body text-ink-soft mt-1">
            Ringkasan identitas dan riwayat pemeriksaan warga #{id}.
          </p>
        </div>

        <Link to={`/warga/${id}/periksa`}>
          <Button variant="primary" icon={ClipboardPlus}>
            Catat Pemeriksaan
          </Button>
        </Link>
      </header>

      <Kartu className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-h2 font-semibold text-ink">
            Detail Profil & Riwayat (Placeholder Fase 2)
          </h2>
          <Chip variant="info">Menunggu Fase 3</Chip>
        </div>
        <p className="text-body text-ink-soft">
          NIK tersamarkan dengan tombol &ldquo;Tampilkan&rdquo;, umur otomatis, daftar riwayat, dan grafik tren akan dilengkapi pada fase berikutnya.
        </p>
      </Kartu>
    </div>
  );
}

export default ProfilWargaPage;
