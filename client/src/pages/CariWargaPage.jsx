import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Search,
  UserPlus,
  X,
} from 'lucide-react';
import KartuWarga from '../components/warga/KartuWarga';
import {
  Button,
  Kartu,
  KeadaanKosong,
  PesanError,
  SkeletonCard,
  Spinner,
} from '../components/ui';
import { fetchWarga } from '../features/warga/wargaSlice';
import { useDebounce } from '../hooks/useDebounce';
import { DAFTAR_KATEGORI } from '../utils/umur';

const FILTER_KATEGORI = [
  { value: '', label: 'Semua' },
  ...DAFTAR_KATEGORI.map((k) => ({ value: k.value, label: k.label })),
];

const LIMIT_PER_HALAMAN = 10;

export function CariWargaPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const isModePeriksa = searchParams.get('mode') === 'periksa';

  const { list, pagination, listStatus, listError } = useSelector(
    (state) => state.warga
  );

  const [inputCari, setInputCari] = useState('');
  const debouncedCari = useDebounce(inputCari, 300);
  const [submittedQuery, setSubmittedQuery] = useState(null);
  const [kategori, setKategori] = useState('');
  const [page, setPage] = useState(1);

  const queryAktif = (submittedQuery !== null ? submittedQuery : debouncedCari).trim();

  useEffect(() => {
    dispatch(
      fetchWarga({
        q: queryAktif,
        kategori,
        page,
        limit: LIMIT_PER_HALAMAN,
      })
    );
  }, [dispatch, queryAktif, kategori, page]);

  const handleSubmitCari = (e) => {
    e.preventDefault();
    setSubmittedQuery(inputCari.trim());
    setPage(1);
  };

  const handleResetFilter = () => {
    setInputCari('');
    setSubmittedQuery('');
    setKategori('');
    setPage(1);
  };

  const handlePilihWarga = (warga) => {
    if (isModePeriksa) {
      navigate(`/warga/${warga.id}/periksa`);
      return;
    }
    navigate(`/warga/${warga.id}`);
  };

  const muatUlang = () => {
    dispatch(
      fetchWarga({
        q: queryAktif,
        kategori,
        page,
        limit: LIMIT_PER_HALAMAN,
      })
    );
  };

  const adaFilterAktif = Boolean(queryAktif || kategori);
  const totalData = pagination?.total ?? 0;
  const halamanAktif = pagination?.page ?? page;
  const totalHalaman = Math.max(1, pagination?.totalPages ?? 1);

  return (
    <div className="flex flex-col gap-6">
      {/* Navigasi Kembali ke Dashboard */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 min-h-[48px] px-3 rounded-md text-body font-semibold text-primary hover:bg-primary-tint/60 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 shrink-0" strokeWidth={2.25} aria-hidden="true" />
          <span>Kembali ke Dashboard</span>
        </Link>

        <Link to="/warga/baru">
          <Button variant="outline" icon={UserPlus}>
            Daftarkan Warga Baru
          </Button>
        </Link>
      </div>

      {/* Banner khusus mode ?mode=periksa */}
      {isModePeriksa ? (
        <Kartu variant="info" className="p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-md bg-white border border-primary/20 text-primary flex items-center justify-center shrink-0">
            <ClipboardCheck className="w-6 h-6" strokeWidth={2.25} aria-hidden="true" />
          </div>
          <div>
            <p className="text-h3 font-bold text-primary">
              Pilih warga yang akan diperiksa bulan ini
            </p>
            <p className="text-caption text-ink mt-0.5">
              Ketik nama atau NIK warga lalu tekan kartu warga untuk membuka formulir pemeriksaan bulanan.
            </p>
          </div>
        </Kartu>
      ) : null}

      {/* Kartu Pencarian Global & Filter Kategori */}
      <Kartu className="p-6 flex flex-col gap-5">
        <div>
          <h1 className="text-h1 font-bold text-primary">
            {isModePeriksa
              ? 'Cari Warga untuk Pemeriksaan'
              : 'Pencarian & Registrasi Warga'}
          </h1>
          <p className="text-body text-ink-soft mt-1">
            Cari warga terdaftar berdasarkan nama lengkap atau 16 digit NIK.
          </p>
        </div>

        <form onSubmit={handleSubmitCari} className="flex flex-col gap-2">
          <label htmlFor="input-cari-warga" className="text-body font-semibold text-ink">
            Cari nama atau NIK
          </label>
          <div className="flex flex-col sm:flex-row items-stretch gap-3">
            <div className="flex-1 flex items-center rounded-md border-2 border-cream-dark bg-white min-h-comfort px-4 gap-3 focus-within:border-primary transition-colors">
              <Search
                className="w-6 h-6 text-primary shrink-0"
                strokeWidth={2.25}
                aria-hidden="true"
              />
              <input
                id="input-cari-warga"
                type="search"
                value={inputCari}
                onChange={(e) => {
                  setInputCari(e.target.value);
                  setSubmittedQuery(null);
                  setPage(1);
                }}
                placeholder="Ketik nama lengkap atau 16 digit NIK…"
                className="w-full bg-transparent py-3 text-body text-ink placeholder:text-ink-muted focus:outline-none"
              />
              {inputCari ? (
                <button
                  type="button"
                  onClick={() => {
                    setInputCari('');
                    setSubmittedQuery('');
                    setPage(1);
                  }}
                  aria-label="Hapus kata kunci pencarian"
                  className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-sm text-ink-soft hover:bg-cream hover:text-ink transition-colors"
                >
                  <X className="w-5 h-5" strokeWidth={2.25} aria-hidden="true" />
                </button>
              ) : null}
            </div>

            <Button type="submit" variant="primary" icon={Search}>
              Cari
            </Button>
          </div>
        </form>

        {/* Filter Kategori yang semuanya terlihat */}
        <div className="flex flex-col gap-2 pt-1">
          <span className="text-caption font-semibold text-ink-soft">
            Saring berdasarkan kategori warga:
          </span>
          <div
            role="group"
            aria-label="Filter kategori warga"
            className="flex flex-wrap gap-2.5"
          >
            {FILTER_KATEGORI.map((item) => {
              const aktif = kategori === item.value;
              return (
                <button
                  key={item.value || 'semua'}
                  type="button"
                  aria-pressed={aktif}
                  onClick={() => {
                    setKategori(item.value);
                    setPage(1);
                  }}
                  className={[
                    'min-h-[48px] px-4 py-2 rounded-md text-caption font-semibold border-2 transition-colors',
                    aktif
                      ? 'bg-primary text-white border-primary shadow-card'
                      : 'bg-[#FBF8F0] text-ink border-cream-dark hover:bg-primary-tint/50',
                  ].join(' ')}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </Kartu>

      {/* Ringkasan Hasil Pencarian */}
      {listStatus === 'succeeded' ? (
        <div className="flex flex-wrap items-center justify-between gap-3 px-1">
          <p className="text-body text-ink">
            Menampilkan <strong className="text-primary">{list.length}</strong> dari{' '}
            <strong className="text-primary">{totalData}</strong> warga terdaftar
            {queryAktif ? (
              <>
                {' '}
                untuk kata kunci <strong>&ldquo;{queryAktif}&rdquo;</strong>
              </>
            ) : null}
          </p>

          {adaFilterAktif ? (
            <button
              type="button"
              onClick={handleResetFilter}
              className="min-h-[48px] px-3 text-caption font-semibold text-primary underline hover:text-primary-dark"
            >
              Tampilkan semua warga
            </button>
          ) : null}
        </div>
      ) : null}

      {/* State Loading */}
      {listStatus === 'loading' ? (
        <div className="flex flex-col gap-4">
          <Spinner label="Sedang memuat daftar warga…" />
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </div>
      ) : null}

      {/* State Error */}
      {listStatus === 'failed' ? (
        <PesanError
          title="Gagal Memuat Daftar Warga"
          message={listError || 'Terjadi kendala saat mengambil data warga.'}
          onRetry={muatUlang}
        />
      ) : null}

      {/* State Kosong atau Tidak Ditemukan */}
      {listStatus === 'succeeded' && list.length === 0 ? (
        adaFilterAktif ? (
          <KeadaanKosong
            title="Warga tidak ditemukan"
            description={
              queryAktif
                ? `Tidak ada warga dengan nama atau NIK "${queryAktif}"${
                    kategori
                      ? ` pada kategori ${
                          FILTER_KATEGORI.find((f) => f.value === kategori)?.label || ''
                        }`
                      : ''
                  }. Periksa ejaan atau daftarkan sebagai warga baru.`
                : 'Belum ada warga terdaftar pada kategori ini.'
            }
            actionLabel="Tambah Warga Baru"
            actionIcon={UserPlus}
            onAction={() => navigate('/warga/baru')}
          />
        ) : (
          <KeadaanKosong
            title="Belum ada warga terdaftar"
            description="Data warga masih kosong. Daftarkan warga baru satu kali untuk mulai mencatat pemeriksaan bulanan."
            actionLabel="Tambah Warga Baru"
            actionIcon={UserPlus}
            onAction={() => navigate('/warga/baru')}
          />
        )
      ) : null}

      {/* Daftar Kartu Warga */}
      {listStatus === 'succeeded' && list.length > 0 ? (
        <div className="flex flex-col gap-4" aria-label="Daftar hasil pencarian warga">
          {list.map((warga) => (
            <KartuWarga
              key={warga.id}
              warga={warga}
              mode={isModePeriksa ? 'periksa' : 'profil'}
              onSelect={handlePilihWarga}
            />
          ))}
        </div>
      ) : null}

      {/* Paginasi */}
      {listStatus === 'succeeded' && totalData > 0 ? (
        <Kartu className="p-4 flex flex-wrap items-center justify-between gap-4">
          <p className="text-body font-semibold text-ink">
            Halaman {halamanAktif} dari {totalHalaman}
          </p>

          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="compact"
              icon={ChevronLeft}
              disabled={halamanAktif <= 1}
              onClick={() => setPage((prev) => Math.max(1, prev - 1))}
            >
              Sebelumnya
            </Button>

            <Button
              variant="outline"
              size="compact"
              disabled={halamanAktif >= totalHalaman}
              onClick={() => setPage((prev) => Math.min(totalHalaman, prev + 1))}
            >
              <span>Berikutnya</span>
              <ChevronRight className="w-5 h-5 shrink-0" strokeWidth={2.25} aria-hidden="true" />
            </Button>
          </div>
        </Kartu>
      ) : null}
    </div>
  );
}

export default CariWargaPage;
