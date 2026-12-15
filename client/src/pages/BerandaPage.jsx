import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Search,
  UserPlus,
} from 'lucide-react';
import { fetchDashboardRingkasan } from '../features/dashboard/dashboardSlice';
import {
  Button,
  Chip,
  Kartu,
  KeadaanKosong,
  PesanError,
  SkeletonCard,
  Spinner,
} from '../components/ui';
import {
  formatNamaBulan,
  formatTanggalSingkat,
  formatWaktuJam,
} from '../utils/formatTanggal';
import { formatAngkaId } from '../utils/formatAngka';
import { maskNik } from '../utils/maskNik';

const LABEL_KATEGORI = {
  bayi_balita: 'Bayi/Balita',
  remaja: 'Remaja',
  usia_produktif: 'Usia Produktif',
  lansia: 'Lansia',
};

const PAGE_SIZE = 5;

const DEFAULT_TABLEAU_EMBED_URL =
  'https://public.tableau.com/shared/PGP6BWW8C?:showVizHome=no&:embed=true';
const TABLEAU_EXTERNAL_URL =
  'https://public.tableau.com/shared/PGP6BWW8C?:display_count=n&:origin=viz_share_link';

function formatMetrikUtama(item) {
  const parts = [];
  if (item.bb !== null && item.bb !== undefined) parts.push(`BB: ${formatAngkaId(item.bb)} kg`);
  if (item.tb !== null && item.tb !== undefined) parts.push(`TB: ${formatAngkaId(item.tb)} cm`);
  if (item.sistolik !== null && item.diastolik !== null) {
    parts.push(`TD: ${item.sistolik}/${item.diastolik} mmHg`);
  }
  if (item.lingkar_kepala !== null && item.lingkar_kepala !== undefined) {
    parts.push(`LK: ${formatAngkaId(item.lingkar_kepala)} cm`);
  }
  if (item.lingkar_pinggang !== null && item.lingkar_pinggang !== undefined) {
    parts.push(`LP: ${formatAngkaId(item.lingkar_pinggang)} cm`);
  }
  if (item.lila !== null && item.lila !== undefined) {
    parts.push(`LiLA: ${formatAngkaId(item.lila)} cm`);
  }
  return parts;
}

function getStatusPemeriksaan(item) {
  const catatanLower = String(item.catatan || '').toLowerCase();
  if (catatanLower.includes('perlu dicek ulang')) {
    return { variant: 'perhatian', label: 'Perlu dicek ulang' };
  }
  return { variant: 'sukses', label: 'Terisi' };
}

export function BerandaPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { ringkasan, aktivitas, status, error } = useSelector(
    (state) => state.dashboard
  );

  const [cari, setCari] = useState('');
  const [halaman, setHalaman] = useState(1);
  const [tableauLoaded, setTableauLoaded] = useState(false);

  const tableauEmbedUrl = (
    import.meta.env.VITE_TABLEAU_URL ?? DEFAULT_TABLEAU_EMBED_URL
  ).trim();

  const [periodeBerjalan] = useState(() => {
    const now = new Date();
    return {
      bulan: now.getMonth() + 1,
      tahun: now.getFullYear(),
    };
  });
  const { bulan, tahun } = periodeBerjalan;

  const muatUlang = () => {
    dispatch(fetchDashboardRingkasan({ bulan, tahun }));
  };

  useEffect(() => {
    dispatch(fetchDashboardRingkasan({ bulan, tahun }));
  }, [dispatch, bulan, tahun]);

  const aktivitasTersaring = useMemo(() => {
    const q = cari.trim().toLowerCase();
    if (!q) return aktivitas;
    return aktivitas.filter((item) => {
      const nama = String(item.warga?.nama || '').toLowerCase();
      const nik = String(item.warga?.nik || '').toLowerCase();
      return nama.includes(q) || nik.includes(q);
    });
  }, [aktivitas, cari]);

  const totalHalaman = Math.max(
    1,
    Math.ceil(aktivitasTersaring.length / PAGE_SIZE)
  );
  const halamanAktif = Math.min(halaman, totalHalaman);
  const mulaiIdx = (halamanAktif - 1) * PAGE_SIZE;
  const barisTampil = aktivitasTersaring.slice(mulaiIdx, mulaiIdx + PAGE_SIZE);

  const totalWarga = ringkasan?.total_warga ?? 0;
  const sudahDiperiksa = ringkasan?.sudah_diperiksa ?? 0;
  const belumDiperiksa = ringkasan?.belum_diperiksa ?? 0;
  const persentase =
    totalWarga > 0 ? Math.round((sudahDiperiksa / totalWarga) * 100) : 0;

  return (
    <div className="flex flex-col gap-6">
      {/* Kartu Judul & Dua Tombol Aksi (sesuai Figma + cakupan bagian B) */}
      <Kartu className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 p-6">
        <div>
          <p className="text-caption font-semibold text-primary">
            Periode {formatNamaBulan(bulan)} {tahun}
          </p>
          <h1 className="text-h1 font-bold text-primary mt-1">
            Dashboard Operasional
          </h1>
          <p className="text-body text-ink-soft mt-1">
            Ringkasan pencatatan pemeriksaan Posyandu RW 03 Kelurahan Made.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <Link to="/warga/baru">
            <Button variant="outline" icon={UserPlus}>
              Daftarkan Warga Baru
            </Button>
          </Link>
          <Link to="/warga">
            <Button variant="primary" icon={Search}>
              Cari Warga
            </Button>
          </Link>
        </div>
      </Kartu>

      {status === 'loading' && !ringkasan ? (
        <div className="flex flex-col gap-5">
          <Spinner />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        </div>
      ) : null}

      {status === 'failed' && error ? (
        <PesanError
          title="Gagal Memuat Ringkasan Dashboard"
          message={error}
          onRetry={muatUlang}
        />
      ) : null}

      {ringkasan ? (
        <>
          {/* 3 Kartu Ringkasan */}
          <section
            aria-label="Ringkasan capaian bulan berjalan"
            className="grid grid-cols-1 md:grid-cols-3 gap-5"
          >
            {/* Kartu 1: Total Warga Terdaftar + Rincian 4 Kategori */}
            <Kartu className="flex flex-col justify-between gap-3">
              <div>
                <p className="text-caption font-semibold text-ink-soft">
                  Total Warga Terdaftar
                </p>
                <p className="mt-2 flex items-baseline gap-2">
                  <span className="text-display font-bold text-primary">
                    {totalWarga}
                  </span>
                  <span className="text-body font-semibold text-ink-soft">
                    Warga
                  </span>
                </p>
              </div>

              <div className="pt-3 border-t border-cream-dark grid grid-cols-2 gap-x-3 gap-y-1.5 text-caption text-ink">
                {(ringkasan.per_kategori || []).map((k) => (
                  <div key={k.kategori} className="flex items-center justify-between gap-1">
                    <span className="text-ink-soft truncate">
                      {LABEL_KATEGORI[k.kategori] || k.kategori}
                    </span>
                    <span className="font-semibold text-ink">{k.terdaftar}</span>
                  </div>
                ))}
              </div>
            </Kartu>

            {/* Kartu 2: Sudah Diperiksa Bulan Ini + Persentase + Progress Bar */}
            <Kartu className="flex flex-col justify-between gap-3">
              <div>
                <p className="text-caption font-semibold text-ink-soft">
                  Sudah Diperiksa Bulan Ini
                </p>
                <p className="mt-2 flex items-baseline gap-2 flex-wrap">
                  <span className="text-display font-bold text-primary">
                    {sudahDiperiksa}
                  </span>
                  <span className="text-h3 font-semibold text-ink-soft">
                    / {totalWarga} ({persentase}%)
                  </span>
                </p>
              </div>

              <div className="flex flex-col gap-2">
                <div
                  role="progressbar"
                  aria-valuenow={persentase}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label="Persentase warga sudah diperiksa bulan ini"
                  className="w-full h-3 bg-cream-dark rounded-full overflow-hidden"
                >
                  <div
                    className="h-full bg-primary rounded-full transition-all duration-200"
                    style={{ width: `${persentase}%` }}
                  />
                </div>
                <p className="text-caption text-ink-soft">
                  Periode {formatNamaBulan(bulan)} {tahun}
                </p>
              </div>
            </Kartu>

            {/* Kartu 3: Belum Diperiksa Bulan Ini + Tautan ke Daftar Belum Hadir */}
            <Kartu className="flex flex-col justify-between gap-3">
              <div>
                <p className="text-caption font-semibold text-ink-soft">
                  Belum Diperiksa Bulan Ini
                </p>
                <p className="mt-2 flex items-baseline gap-2">
                  <span className="text-display font-bold text-primary">
                    {belumDiperiksa}
                  </span>
                  <span className="text-body font-semibold text-ink-soft">
                    Warga
                  </span>
                </p>
              </div>

              <div className="pt-2">
                <Link
                  to="/logbook?tab=belum-hadir"
                  className="inline-flex items-center gap-2 min-h-[48px] text-body font-semibold text-primary hover:text-primary-dark underline"
                >
                  <span>Lihat daftar belum hadir</span>
                  <ArrowRight className="w-5 h-5" strokeWidth={2.25} aria-hidden="true" />
                </Link>
              </div>
            </Kartu>
          </section>

          {/* Tabel Aktivitas Pemeriksaan Terkini (5 data per halaman) */}
          <Kartu className="flex flex-col gap-5 p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-h2 font-semibold text-ink">
                  Aktivitas Pemeriksaan Terkini
                </h2>
                <p className="text-caption text-ink-soft mt-0.5">
                  Menampilkan 5 catatan pemeriksaan per halaman untuk bulan{' '}
                  {formatNamaBulan(bulan)} {tahun}.
                </p>
              </div>

              <div className="w-full sm:w-80">
                <label htmlFor="dashboard-cari-aktivitas" className="sr-only">
                  Cari nama atau NIK warga pada aktivitas terkini
                </label>
                <div className="flex items-center rounded-md border-2 border-cream-dark bg-white px-3.5 min-h-[48px] focus-within:border-primary">
                  <Search
                    className="w-5 h-5 text-ink-soft mr-2.5 shrink-0"
                    strokeWidth={2.25}
                    aria-hidden="true"
                  />
                  <input
                    id="dashboard-cari-aktivitas"
                    type="search"
                    value={cari}
                    onChange={(e) => {
                      setCari(e.target.value);
                      setHalaman(1);
                    }}
                    placeholder="Cari nama atau NIK…"
                    className="w-full bg-transparent py-2 text-caption text-ink placeholder:text-ink-muted focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {barisTampil.length === 0 ? (
              <KeadaanKosong
                title={
                  cari.trim()
                    ? 'Tidak ada pemeriksaan yang cocok'
                    : 'Belum ada pemeriksaan bulan ini'
                }
                description={
                  cari.trim()
                    ? `Tidak ditemukan data pemeriksaan untuk kata kunci "${cari}".`
                    : 'Catat pemeriksaan pertama dengan memilih Cari Warga.'
                }
                actionLabel={cari.trim() ? 'Hapus Pencarian' : 'Cari Warga'}
                onAction={() => {
                  if (cari.trim()) setCari('');
                  else navigate('/warga');
                }}
              />
            ) : (
              <>
                <div className="overflow-x-auto rounded-md border border-cream-dark">
                  <table className="w-full border-collapse text-left">
                    <thead>
                      <tr className="bg-primary text-white text-caption font-semibold">
                        <th className="py-3.5 px-4">Waktu</th>
                        <th className="py-3.5 px-4">Nama Warga</th>
                        <th className="py-3.5 px-4">Kategori</th>
                        <th className="py-3.5 px-4">Metrik Utama</th>
                        <th className="py-3.5 px-4">Status</th>
                        <th className="py-3.5 px-4 text-right">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-cream-dark text-caption">
                      {barisTampil.map((item) => {
                        const metrik = formatMetrikUtama(item);
                        const statusInfo = getStatusPemeriksaan(item);
                        const jam = formatWaktuJam(item.created_at);

                        return (
                          <tr
                            key={item.id}
                            className="bg-white even:bg-[#FBF8F0] hover:bg-primary-tint/35 transition-colors"
                          >
                            <td className="py-4 px-4 align-top whitespace-nowrap">
                              <p className="font-semibold text-ink">
                                {formatTanggalSingkat(item.tanggal_periksa)}
                              </p>
                              {jam ? (
                                <p className="text-caption text-ink-soft">{jam}</p>
                              ) : null}
                            </td>

                            <td className="py-4 px-4 align-top">
                              <p className="text-body font-semibold text-ink">
                                {item.warga?.nama || '-'}
                              </p>
                              <p className="text-caption text-ink-soft">
                                NIK: {maskNik(item.warga?.nik)}
                              </p>
                            </td>

                            <td className="py-4 px-4 align-top whitespace-nowrap">
                              <span className="inline-flex items-center px-3 py-1 rounded-sm bg-primary-tint text-primary font-semibold">
                                {LABEL_KATEGORI[item.warga?.kategori] || '-'}
                              </span>
                              {item.warga?.umur?.label ? (
                                <p className="text-caption text-ink-soft mt-1">
                                  {item.warga.umur.label}
                                </p>
                              ) : null}
                            </td>

                            <td className="py-4 px-4 align-top">
                              <p className="font-semibold text-ink">
                                {metrik.slice(0, 2).join(' • ') || '-'}
                              </p>
                              {metrik.length > 2 ? (
                                <p className="text-caption text-ink-soft mt-0.5">
                                  {metrik.slice(2).join(' • ')}
                                </p>
                              ) : null}
                            </td>

                            <td className="py-4 px-4 align-top whitespace-nowrap">
                              <Chip variant={statusInfo.variant}>
                                {statusInfo.label}
                              </Chip>
                            </td>

                            <td className="py-4 px-4 align-top text-right whitespace-nowrap">
                              <Button
                                variant="outline"
                                size="compact"
                                onClick={() => navigate(`/warga/${item.warga_id}`)}
                              >
                                Detail
                              </Button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Paginasi */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <p className="text-caption text-ink-soft">
                    Menampilkan {mulaiIdx + 1}–
                    {Math.min(mulaiIdx + PAGE_SIZE, aktivitasTersaring.length)} dari{' '}
                    <strong className="text-ink">
                      {aktivitasTersaring.length}
                    </strong>{' '}
                    pemeriksaan
                  </p>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={halamanAktif <= 1}
                      onClick={() => setHalaman((p) => Math.max(1, p - 1))}
                      aria-label="Halaman sebelumnya"
                      className="min-w-[48px] min-h-[48px] px-3 inline-flex items-center justify-center rounded-md border border-cream-dark bg-white text-ink hover:bg-primary-tint disabled:opacity-45 disabled:cursor-not-allowed"
                    >
                      <ChevronLeft className="w-5 h-5" strokeWidth={2.25} aria-hidden="true" />
                    </button>

                    {Array.from({ length: totalHalaman }, (_, i) => i + 1).map(
                      (num) => (
                        <button
                          key={num}
                          type="button"
                          aria-current={num === halamanAktif ? 'page' : undefined}
                          onClick={() => setHalaman(num)}
                          className={[
                            'min-w-[48px] min-h-[48px] px-3 rounded-md text-caption font-semibold transition-colors',
                            num === halamanAktif
                              ? 'bg-primary text-white'
                              : 'border border-cream-dark bg-white text-ink hover:bg-primary-tint',
                          ].join(' ')}
                        >
                          {num}
                        </button>
                      )
                    )}

                    <button
                      type="button"
                      disabled={halamanAktif >= totalHalaman}
                      onClick={() =>
                        setHalaman((p) => Math.min(totalHalaman, p + 1))
                      }
                      aria-label="Halaman berikutnya"
                      className="min-w-[48px] min-h-[48px] px-3 inline-flex items-center justify-center rounded-md border border-cream-dark bg-white text-ink hover:bg-primary-tint disabled:opacity-45 disabled:cursor-not-allowed"
                    >
                      <ChevronRight className="w-5 h-5" strokeWidth={2.25} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </>
            )}
          </Kartu>
        </>
      ) : null}

      {/* Tambahan di luar cakupan kader (atas kesepakatan pemilik proyek): Dashboard Tableau Public */}
      <Kartu className="flex flex-col gap-4 p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h2 className="text-h2 font-semibold text-ink">
              Prioritas Wilayah untuk Digitalisasi Posyandu
            </h2>
            <p className="text-caption text-ink-soft">
              Dashboard ini memakai data publik BPS dan Kemenkes per kabupaten/kota Jawa Timur, bukan data warga CareLog.
            </p>
          </div>

          <a
            href={TABLEAU_EXTERNAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 min-h-[48px] px-4 py-2 rounded-md border-2 border-primary bg-white text-primary hover:bg-primary-tint/50 text-caption font-semibold transition-colors shrink-0"
          >
            <span>Buka di tab baru</span>
            <ExternalLink className="w-4 h-4 shrink-0" strokeWidth={2.25} aria-hidden="true" />
          </a>
        </div>

        {!tableauEmbedUrl ? (
          <KeadaanKosong
            title="Dashboard Tableau belum tersedia"
            description="Alamat embed dashboard Tableau belum dikonfigurasi, sehingga visualisasi wilayah belum dapat ditampilkan."
          />
        ) : (
          <div className="flex flex-col gap-3">
            {!tableauLoaded ? (
              <Spinner label="Sedang memuat dashboard Tableau…" />
            ) : null}

            <div className="w-full rounded-md border border-cream-dark overflow-hidden bg-[#FBF8F0]">
              <iframe
                title="Prioritas Wilayah untuk Digitalisasi Posyandu"
                src={tableauEmbedUrl}
                onLoad={() => setTableauLoaded(true)}
                className="w-full h-[780px] border-0 block"
                loading="lazy"
                allowFullScreen
              />
            </div>
          </div>
        )}
      </Kartu>
    </div>
  );
}

export default BerandaPage;
