import { useParams } from 'react-router-dom';
import { Chip, Kartu } from '../components/ui';

export function PeriksaWargaPage() {
  const { id } = useParams();

  return (
    <div className="flex flex-col gap-6">
      <header>
        <h1 className="text-h1 font-bold text-primary">Catat Pemeriksaan</h1>
        <p className="text-body text-ink-soft mt-1">
          Monthly Logbook pemeriksaan bulan berjalan untuk warga #{id}.
        </p>
      </header>

      <Kartu className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-h2 font-semibold text-ink">
            Stepper Pemeriksaan Dinamis (Placeholder Fase 2)
          </h2>
          <Chip variant="info">Menunggu Fase 4</Chip>
        </div>
        <p className="text-body text-ink-soft">
          Form bertahap dinamis sesuai kategori warga dan validasi kewajaran input akan dilengkapi pada fase berikutnya.
        </p>
      </Kartu>
    </div>
  );
}

export default PeriksaWargaPage;
