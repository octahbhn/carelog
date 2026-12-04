import { Chip, Kartu } from '../components/ui';

export function LogbookPage() {
  return (
    <div className="flex flex-col gap-6">
      <header>
        <h1 className="text-h1 font-bold text-primary">Logbook Bulanan</h1>
        <p className="text-body text-ink-soft mt-1">
          Rekap warga yang sudah diperiksa, daftar belum hadir, dan capaian tahunan.
        </p>
      </header>

      <Kartu className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-h2 font-semibold text-ink">
            Rekapitulasi Logbook (Placeholder Fase 2)
          </h2>
          <Chip variant="info">Menunggu Fase 4</Chip>
        </div>
        <p className="text-body text-ink-soft">
          Filter bulan, tahun, kategori, tabel pemeriksaan, daftar belum hadir, dan grafik capaian satu tahun kalender akan dilengkapi pada fase berikutnya.
        </p>
      </Kartu>
    </div>
  );
}

export default LogbookPage;
