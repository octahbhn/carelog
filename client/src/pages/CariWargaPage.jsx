import { Link, useSearchParams } from 'react-router-dom';
import { UserPlus } from 'lucide-react';
import { Button, Chip, Kartu } from '../components/ui';

export function CariWargaPage() {
  const [searchParams] = useSearchParams();
  const isModePeriksa = searchParams.get('mode') === 'periksa';

  return (
    <div className="flex flex-col gap-6">
      <Kartu className="flex flex-wrap items-center justify-between gap-4 p-6">
        <div>
          <h1 className="text-h1 font-bold text-primary">
            {isModePeriksa
              ? 'Pilih Warga untuk Pemeriksaan'
              : 'Pencarian & Registrasi Warga'}
          </h1>
          <p className="text-body text-ink-soft mt-1">
            {isModePeriksa
              ? 'Cari profil warga berdasarkan NIK atau nama untuk mencatat pemeriksaan bulan berjalan.'
              : 'Temukan profil warga berdasarkan NIK atau nama lengkap, atau daftarkan warga baru.'}
          </p>
        </div>

        <Link to="/warga/baru">
          <Button variant="primary" icon={UserPlus}>
            Tambah Warga Baru
          </Button>
        </Link>
      </Kartu>

      <Kartu className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-h2 font-semibold text-ink">
            Pencarian Global Warga (Placeholder Fase 2)
          </h2>
          <Chip variant="info">Menunggu Fase 3</Chip>
        </div>
        <p className="text-body text-ink-soft">
          Kolom pencarian NIK/nama, filter 4 kategori, dan daftar kartu warga akan dihubungkan ke API pada fase berikutnya.
        </p>
      </Kartu>
    </div>
  );
}

export default CariWargaPage;
