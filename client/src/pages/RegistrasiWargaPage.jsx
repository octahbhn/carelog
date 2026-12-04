import { Chip, Kartu } from '../components/ui';

export function RegistrasiWargaPage() {
  return (
    <div className="flex flex-col gap-6">
      <header>
        <h1 className="text-h1 font-bold text-primary">Tambah Warga Baru</h1>
        <p className="text-body text-ink-soft mt-1">
          Daftarkan identitas warga satu kali untuk pencatatan pemeriksaan bulanan.
        </p>
      </header>

      <Kartu className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-h2 font-semibold text-ink">
            Formulir Registrasi Warga (Placeholder Fase 2)
          </h2>
          <Chip variant="info">Menunggu Fase 3</Chip>
        </div>
        <p className="text-body text-ink-soft">
          Input NIK dengan cek duplikasi dan saran kategori otomatis berdasarkan umur akan dilengkapi pada fase berikutnya.
        </p>
      </Kartu>
    </div>
  );
}

export default RegistrasiWargaPage;
