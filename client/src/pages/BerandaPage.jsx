import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { Button, Chip, Kartu } from '../components/ui';

export function BerandaPage() {
  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-h1 font-bold text-primary">Beranda Kader</h1>
          <p className="text-body text-ink-soft mt-1">
            Ringkasan kegiatan pemeriksaan Posyandu RW 03 bulan berjalan.
          </p>
        </div>

        <Link to="/warga">
          <Button variant="primary" icon={Search}>
            Cari Warga
          </Button>
        </Link>
      </header>

      <Kartu className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-h2 font-semibold text-ink">
            Fondasi Beranda Siap (Fase 2)
          </h2>
          <Chip variant="info">Menunggu Fase 3</Chip>
        </div>
        <p className="text-body text-ink-soft">
          Ringkasan angka terdaftar, sudah diperiksa, belum diperiksa, serta rincian per 4 kategori akan dilengkapi pada fase berikutnya.
        </p>
      </Kartu>
    </div>
  );
}

export default BerandaPage;
