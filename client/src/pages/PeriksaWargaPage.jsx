import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ClipboardList } from 'lucide-react';
import { Button, Chip, Kartu } from '../components/ui';

/**
 * Halaman sementara untuk /warga/:id/periksa pada Fase 3.
 * Formulir stepper pemeriksaan dinamis akan diimplementasikan di Fase 4.
 */
export function PeriksaWargaPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div className="flex flex-col gap-6 max-w-3xl mx-auto">
      <div>
        <Link
          to={`/warga/${id}`}
          className="inline-flex items-center gap-2 min-h-[48px] px-3 rounded-md text-body font-semibold text-primary hover:bg-primary-tint/60 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 shrink-0" strokeWidth={2.25} aria-hidden="true" />
          <span>Kembali ke Profil Warga</span>
        </Link>
      </div>

      <Kartu className="p-6 flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-md bg-primary-tint text-primary flex items-center justify-center shrink-0">
              <ClipboardList className="w-6 h-6" strokeWidth={2.25} aria-hidden="true" />
            </div>
            <div>
              <h1 className="text-h1 font-bold text-primary">Catat Pemeriksaan</h1>
              <p className="text-caption text-ink-soft">
                Monthly Logbook pemeriksaan bulan berjalan untuk warga #{id}
              </p>
            </div>
          </div>

          <Chip variant="info">Fase Berikutnya</Chip>
        </div>

        <div className="rounded-md bg-[#FBF8F0] border border-cream-dark p-5">
          <p className="text-body font-semibold text-ink">
            Form pemeriksaan dikerjakan di fase berikutnya.
          </p>
          <p className="text-caption text-ink-soft mt-1">
            Pada fase berikutnya, halaman ini akan memuat form bertahap dinamis sesuai kategori warga dan validasi kewajaran input.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Button variant="outline" icon={ArrowLeft} onClick={() => navigate(`/warga/${id}`)}>
            Kembali ke Profil Warga
          </Button>
          <Button
            variant="outline"
            onClick={() => navigate('/warga?mode=periksa')}
          >
            Pilih Warga Lain
          </Button>
        </div>
      </Kartu>
    </div>
  );
}

export default PeriksaWargaPage;
