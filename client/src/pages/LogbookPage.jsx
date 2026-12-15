import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  Calendar,
  CheckCircle2,
  ClipboardPlus,
  Info,
  RotateCcw,
  TrendingUp,
  UserX,
  Users,
} from 'lucide-react';
import {
  Button,
  Chip,
  Kartu,
  KeadaanKosong,
  PesanError,
  SkeletonCard,
  Spinner,
} from '../components/ui';
import { fetchLogbookData } from '../features/logbook/logbookSlice';
import { formatAngkaId, formatUmurRingkas } from '../utils/formatAngka';
import { formatNamaBulan, formatTanggalSingkat } from '../utils/formatTanggal';
import { maskNik } from '../utils/maskNik';
import { DAFTAR_KATEGORI, LABEL_KATEGORI, hitungUmur } from '../utils/umur';

const BULAN_OPTIONS = Array.from({ length: 12 }, (_, idx) => ({
  value: idx + 1,
  label: formatNamaBulan(idx + 1),
}));

const BULAN_SINGKAT = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'Mei',
  'Jun',
  'Jul',
  'Agt',
  'Sep',
  'Okt',
  'Nov',
  'Des',
];

function getInitialPeriod() {
  const now = new Date();
  return {
    bulan: now.getMonth() + 1,
    tahun: now.getFullYear(),
  };
}

function getStatusPemeriksaan(item) {
  const catatanLower = String(item?.catatan || '').toLowerCase();
  if (catatanLower.includes('perlu dicek ulang')) {
    return { variant: 'perhatian', label: 'Perlu dicek ulang' };
  }
  return { variant: 'sukses', label: 'Terisi' };
}

function formatHasilUtama(item) {
  const parts = [];
  if (item.bb !== null && item.bb !== undefined) {
    parts.push(`BB: ${formatAngkaId(item.bb)} kg`);
  }
  if (item.tb !== null && item.tb !== undefined) {
    parts.push(`TB: ${formatAngkaId(item.tb)} cm`);
  }
  if (
    item.sistolik !== null &&
    item.sistolik !== undefined &&
    item.diastolik !== null &&
    item.diastolik !== undefined
  ) {
    parts.push(`TD: ${item.sistolik}/${item.diastolik} mmHg`);
  }
  if (item.lingkar_kepala !== null && item.lingkar_kepala !== undefined) {
    parts.push(`Lingkar Kepala: ${formatAngkaId(item.lingkar_kepala)} cm`);
  }
  if (item.lingkar_pinggang !== null && item.lingkar_pinggang !== undefined) {
    parts.push(`Lingkar Pinggang: ${formatAngkaId(item.lingkar_pinggang)} cm`);
  }
  if (item.lila !== null && item.lila !== undefined) {
    parts.push(`LiLA: ${formatAngkaId(item.lila)} cm`);
  }
  return parts;
}

function formatAlamatRtRw(warga) {
  const rtRw = [
    warga.rt !== null && warga.rt !== undefined && warga.rt !== ''
      ? `RT ${String(warga.rt).padStart(2, '0')}`
      : '',
    warga.rw !== null && warga.rw !== undefined && warga.rw !== ''
      ? `RW ${String(warga.rw).padStart(2, '0')}`
      : '',
  ]
    .filter(Boolean)
    .join(' / ');

  if (warga.alamat && rtRw) return `${warga.alamat} (${rtRw})`;
  return warga.alamat || rtRw || '-';
}

export function LogbookPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const [defaultPeriod] = useState(() => getInitialPeriod());
  const [bulan, setBulan] = useState(defaultPeriod.bulan);
  const [tahun, setTahun] = useState(defaultPeriod.tahun);
  const [kategori, setKategori] = useState('');
  const [tabAktif, setTabAktif] = useState(() =>
    searchParams.get('tab') === 'belum-hadir'
      ? 'belum-hadir'
      : 'sudah-diperiksa'
  );

  const {
    sudahDiperiksa,
    belumHadir,
    tahunan,
    isDemoFallback,
    listStatus,
    error,
  } = useSelector((state) => state.logbook);

  const tahunOptions = useMemo(() => {
    const base = new Set([2025, 2026, defaultPeriod.tahun]);
    return Array.from(base).sort((a, b) => a - b);
  }, [defaultPeriod.tahun]);

  useEffect(() => {
    dispatch(fetchLogbookData({ bulan, tahun, kategori }));
  }, [dispatch, bulan, tahun, kategori]);

  const handleUbahTab = (tab) => {
    setTabAktif(tab);
    if (tab === 'belum-hadir') {
      setSearchParams({ tab: 'belum-hadir' }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  };

  const handleResetFilter = () => {
    setBulan(defaultPeriod.bulan);
    setTahun(defaultPeriod.tahun);
    setKategori('');
  };

  const muatUlang = () => {
    dispatch(fetchLogbookData({ bulan, tahun, kategori }));
  };

  const jumlahSudah = sudahDiperiksa.length;
  const jumlahBelum = belumHadir.length;
  const totalSasaran = jumlahSudah + jumlahBelum;
  const persentaseKehadiran =
    totalSasaran > 0 ? Math.round((jumlahSudah / totalSasaran) * 100) : 0;

  const dataBulanan = useMemo(() => {
    const mapBulan = new Map();
    for (const item of tahunan?.bulanan || []) {
      mapBulan.set(Number(item.bulan), Number(item.jumlah_diperiksa) || 0);
    }
    return Array.from({ length: 12 }, (_, idx) => {
      const bulanKe = idx + 1;
      return {
        bulan: bulanKe,
        label: BULAN_SINGKAT[idx],
        namaLengkap: formatNamaBulan(bulanKe),
        jumlah: mapBulan.get(bulanKe) ?? 0,
      };
    });
  }, [tahunan]);

  const nilaiMaksGrafik = useMemo(() => {
    const maxItem = Math.max(...dataBulanan.map((d) => d.jumlah), 0);
    return Math.max(maxItem, 1);
  }, [dataBulanan]);

  const kesimpulanGrafik = useMemo(() => {
    const totalSetahun = dataBulanan.reduce((acc, d) => acc + d.jumlah, 0);
    if (totalSetahun === 0) {
      return `Belum ada pemeriksaan tercatat sepanjang tahun ${tahun} untuk filter ini.`;
    }
    const puncak = dataBulanan.reduce(
      (best, curr) => (curr.jumlah > best.jumlah ? curr : best),
      dataBulanan[0]
    );
    const rataRata = formatAngkaId(totalSetahun / 12, 1);
    return `Sepanjang tahun ${tahun} tercatat ${totalSetahun} pemeriksaan (rata-rata ${rataRata} per bulan), dengan jumlah terbanyak pada ${puncak.namaLengkap} (${puncak.jumlah} warga).`;
  }, [dataBulanan, tahun]);

  const adaFilterBerubah =
    bulan !== defaultPeriod.bulan ||
    tahun !== defaultPeriod.tahun ||
    kategori !== '';

  return (
    <div className="flex flex-col gap-6">
      {/* Header Halaman */}
      <Kartu className="p-6 flex flex-col gap-2">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-caption font-semibold text-primary">
              Periode {formatNamaBulan(bulan)} {tahun}
              {kategori ? ` • ${LABEL_KATEGORI[kategori] || kategori}` : ''}
            </p>
            <h1 className="text-h1 font-bold text-primary mt-1">
              Logbook Bulanan
            </h1>
            <p className="text-body text-ink-soft mt-1">
              Rekapitulasi pemeriksaan bulanan Posyandu RW 03 Kelurahan Made, daftar warga belum hadir, dan capaian satu tahun kalender.
            </p>
          </div>
        </div>

        {isDemoFallback ? (
          <div className="mt-2 rounded-md bg-primary-tint/70 border border-primary/25 px-4 py-3 flex items-start gap-3">
            <Info
              className="w-5 h-5 text-primary shrink-0 mt-0.5"
              strokeWidth={2.25}
              aria-hidden="true"
            />
            <p className="text-caption text-ink">
              Menampilkan data pratinjau demo karena koneksi server/database sedang tidak tersedia.
            </p>
          </div>
        ) : null}
      </Kartu>

      {/* Filter & Kontrol Atas */}
      <Kartu className="p-6 flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-h2 font-semibold text-ink">
            Pilih Periode dan Kategori Warga
          </h2>

          {adaFilterBerubah ? (
            <Button
              variant="outline"
              size="compact"
              icon={RotateCcw}
              onClick={handleResetFilter}
            >
              Kembali ke Bulan Ini
            </Button>
          ) : null}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="logbook-filter-bulan"
              className="text-body font-semibold text-ink"
            >
              Bulan
            </label>
            <select
              id="logbook-filter-bulan"
              value={bulan}
              onChange={(e) => setBulan(Number(e.target.value))}
              className="min-h-comfort rounded-md border-2 border-cream-dark bg-white px-4 py-3 text-body text-ink focus:border-primary focus:outline-none"
            >
              {BULAN_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="logbook-filter-tahun"
              className="text-body font-semibold text-ink"
            >
              Tahun
            </label>
            <select
              id="logbook-filter-tahun"
              value={tahun}
              onChange={(e) => setTahun(Number(e.target.value))}
              className="min-h-comfort rounded-md border-2 border-cream-dark bg-white px-4 py-3 text-body text-ink focus:border-primary focus:outline-none"
            >
              {tahunOptions.map((th) => (
                <option key={th} value={th}>
                  {th}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="logbook-filter-kategori"
              className="text-body font-semibold text-ink"
            >
              Kategori Warga
            </label>
            <select
              id="logbook-filter-kategori"
              value={kategori}
              onChange={(e) => setKategori(e.target.value)}
              className="min-h-comfort rounded-md border-2 border-cream-dark bg-white px-4 py-3 text-body text-ink focus:border-primary focus:outline-none"
            >
              <option value="">Semua Kategori</option>
              {DAFTAR_KATEGORI.map((kat) => (
                <option key={kat.value} value={kat.value}>
                  {kat.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </Kartu>

      {/* State Loading Awal */}
      {listStatus === 'loading' && totalSasaran === 0 ? (
        <div className="flex flex-col gap-4">
          <Spinner label="Sedang memuat rekapitulasi logbook…" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        </div>
      ) : null}

      {/* State Error */}
      {listStatus === 'failed' ? (
        <PesanError
          title="Gagal Memuat Logbook Bulanan"
          message={error || 'Terjadi kendala saat mengambil data logbook.'}
          onRetry={muatUlang}
        />
      ) : null}

      {/* Ringkasan Capaian Bulanan (4 Kartu KPI) */}
      {listStatus !== 'failed' ? (
        <>
          <section
            aria-label="Ringkasan capaian bulanan"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            <Kartu className="flex flex-col justify-between gap-2">
              <div className="flex items-center justify-between gap-2">
                <p className="text-caption font-semibold text-ink-soft">
                  Total Sasaran Terdaftar
                </p>
                <Users
                  className="w-6 h-6 text-primary shrink-0"
                  strokeWidth={2.25}
                  aria-hidden="true"
                />
              </div>
              <p className="flex items-baseline gap-2">
                <span className="text-display font-bold text-primary">
                  {totalSasaran}
                </span>
                <span className="text-body font-semibold text-ink-soft">
                  Warga
                </span>
              </p>
            </Kartu>

            <Kartu className="flex flex-col justify-between gap-2">
              <div className="flex items-center justify-between gap-2">
                <p className="text-caption font-semibold text-ink-soft">
                  Sudah Diperiksa Bulan Ini
                </p>
                <CheckCircle2
                  className="w-6 h-6 text-success shrink-0"
                  strokeWidth={2.25}
                  aria-hidden="true"
                />
              </div>
              <p className="flex items-baseline gap-2">
                <span className="text-display font-bold text-primary">
                  {jumlahSudah}
                </span>
                <span className="text-body font-semibold text-ink-soft">
                  Warga
                </span>
              </p>
            </Kartu>

            <Kartu className="flex flex-col justify-between gap-2">
              <div className="flex items-center justify-between gap-2">
                <p className="text-caption font-semibold text-ink-soft">
                  Belum Hadir (Perlu Kunjungan Rumah)
                </p>
                <UserX
                  className="w-6 h-6 text-warning shrink-0"
                  strokeWidth={2.25}
                  aria-hidden="true"
                />
              </div>
              <p className="flex items-baseline gap-2">
                <span className="text-display font-bold text-primary">
                  {jumlahBelum}
                </span>
                <span className="text-body font-semibold text-ink-soft">
                  Warga
                </span>
              </p>
            </Kartu>

            <Kartu className="flex flex-col justify-between gap-3">
              <div className="flex items-center justify-between gap-2">
                <p className="text-caption font-semibold text-ink-soft">
                  Persentase Kehadiran
                </p>
                <TrendingUp
                  className="w-6 h-6 text-primary shrink-0"
                  strokeWidth={2.25}
                  aria-hidden="true"
                />
              </div>
              <p className="flex items-baseline gap-1.5">
                <span className="text-display font-bold text-primary">
                  {persentaseKehadiran}%
                </span>
              </p>
              <div
                role="progressbar"
                aria-valuenow={persentaseKehadiran}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Persentase kehadiran bulan terpilih"
                className="w-full h-3 bg-cream-dark rounded-full overflow-hidden"
              >
                <div
                  className="h-full bg-primary rounded-full transition-all duration-200"
                  style={{ width: `${persentaseKehadiran}%` }}
                />
              </div>
            </Kartu>
          </section>

          {/* Grafik Capaian Satu Tahun Kalender (CSS/SVG Murni) */}
          <Kartu className="p-6 flex flex-col gap-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-h2 font-semibold text-ink">
                  Grafik Capaian Satu Tahun Kalender ({tahun})
                </h2>
                <p className="text-caption text-ink-soft mt-1">
                  Jumlah warga yang diperiksa setiap bulan dari Januari hingga Desember.
                </p>
              </div>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-sm bg-primary-tint text-primary text-caption font-semibold">
                <Calendar className="w-4 h-4 shrink-0" strokeWidth={2.25} aria-hidden="true" />
                <span>Bulan dipilih: {formatNamaBulan(bulan)}</span>
              </span>
            </div>

            <div
              role="img"
              aria-label={`Diagram batang capaian pemeriksaan tahun ${tahun}`}
              className="overflow-x-auto pb-2"
            >
              <div className="min-w-[640px] grid grid-cols-12 gap-2.5 items-end pt-4 px-2 border-b-2 border-cream-dark">
                {dataBulanan.map((item) => {
                  const tinggiPersen =
                    item.jumlah > 0
                      ? Math.max(10, Math.round((item.jumlah / nilaiMaksGrafik) * 100))
                      : 0;
                  const adalahBulanDipilih = item.bulan === bulan;

                  return (
                    <div
                      key={item.bulan}
                      className="flex flex-col items-center gap-2"
                    >
                      <span
                        className={[
                          'text-caption font-bold',
                          adalahBulanDipilih ? 'text-primary' : 'text-ink',
                        ].join(' ')}
                      >
                        {item.jumlah}
                      </span>

                      <div className="w-full h-44 flex items-end justify-center px-1">
                        {item.jumlah > 0 ? (
                          <svg
                            viewBox="0 0 40 100"
                            preserveAspectRatio="none"
                            aria-hidden="true"
                            className="w-full max-w-[44px] rounded-t-sm overflow-hidden"
                            style={{ height: `${tinggiPersen}%` }}
                          >
                            <rect
                              x="0"
                              y="0"
                              width="40"
                              height="100"
                              rx="4"
                              fill={adalahBulanDipilih ? '#0E3D57' : '#16587B'}
                              opacity={adalahBulanDipilih ? '1' : '0.78'}
                            />
                          </svg>
                        ) : (
                          <div
                            aria-hidden="true"
                            className="w-full max-w-[44px] h-1.5 rounded-t-sm bg-cream-dark"
                          />
                        )}
                      </div>

                      <span
                        className={[
                          'text-caption font-semibold pb-2',
                          adalahBulanDipilih
                            ? 'text-primary underline decoration-2 underline-offset-4'
                            : 'text-ink-soft',
                        ].join(' ')}
                      >
                        {item.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="rounded-md bg-primary-tint/60 border border-primary/20 px-4 py-3.5">
              <p className="text-body font-medium text-ink">{kesimpulanGrafik}</p>
            </div>
          </Kartu>

          {/* Dua Tab Daftar Warga */}
          <Kartu className="p-6 flex flex-col gap-5">
            <div
              role="tablist"
              aria-label="Daftar warga logbook bulanan"
              className="flex flex-wrap gap-3 border-b border-cream-dark pb-4"
            >
              <button
                type="button"
                role="tab"
                aria-selected={tabAktif === 'sudah-diperiksa'}
                onClick={() => handleUbahTab('sudah-diperiksa')}
                className={[
                  'min-h-comfort px-5 py-3 rounded-md text-body font-semibold border-2 transition-colors inline-flex items-center gap-2.5',
                  tabAktif === 'sudah-diperiksa'
                    ? 'bg-primary text-white border-primary shadow-card'
                    : 'bg-white text-ink border-cream-dark hover:bg-primary-tint/40',
                ].join(' ')}
              >
                <CheckCircle2 className="w-5 h-5 shrink-0" strokeWidth={2.25} aria-hidden="true" />
                <span>Sudah Diperiksa ({jumlahSudah})</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={tabAktif === 'belum-hadir'}
                onClick={() => handleUbahTab('belum-hadir')}
                className={[
                  'min-h-comfort px-5 py-3 rounded-md text-body font-semibold border-2 transition-colors inline-flex items-center gap-2.5',
                  tabAktif === 'belum-hadir'
                    ? 'bg-primary text-white border-primary shadow-card'
                    : 'bg-white text-ink border-cream-dark hover:bg-primary-tint/40',
                ].join(' ')}
              >
                <UserX className="w-5 h-5 shrink-0" strokeWidth={2.25} aria-hidden="true" />
                <span>Daftar Belum Hadir ({jumlahBelum})</span>
              </button>
            </div>

            {/* TAB 1: SUDAH DIPERIKSA */}
            {tabAktif === 'sudah-diperiksa' ? (
              sudahDiperiksa.length === 0 ? (
                <KeadaanKosong
                  title="Belum ada warga yang diperiksa"
                  description={`Belum ada catatan pemeriksaan pada ${formatNamaBulan(
                    bulan
                  )} ${tahun}${
                    kategori
                      ? ` untuk kategori ${LABEL_KATEGORI[kategori] || kategori}`
                      : ''
                  }.`}
                  actionLabel="Mulai Catat Pemeriksaan"
                  actionIcon={ClipboardPlus}
                  onAction={() => navigate('/warga?mode=periksa')}
                />
              ) : (
                <div className="overflow-x-auto rounded-md border border-cream-dark">
                  <table className="w-full border-collapse text-left">
                    <thead>
                      <tr className="bg-primary text-white text-caption font-semibold">
                        <th className="py-3.5 px-4">Nama Warga</th>
                        <th className="py-3.5 px-4">NIK</th>
                        <th className="py-3.5 px-4">Kategori</th>
                        <th className="py-3.5 px-4">Tanggal Periksa</th>
                        <th className="py-3.5 px-4">Hasil Utama</th>
                        <th className="py-3.5 px-4">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-cream-dark text-caption">
                      {sudahDiperiksa.map((item) => {
                        const wargaId = item.warga_id || item.warga?.id;
                        const kat = item.warga?.kategori;
                        const hasil = formatHasilUtama(item);
                        const statusInfo = getStatusPemeriksaan(item);
                        const umurLabel = item.warga?.umur
                          ? formatUmurRingkas(item.warga.umur, kat)
                          : '';

                        return (
                          <tr
                            key={item.id}
                            className="bg-white even:bg-[#FBF8F0] hover:bg-primary-tint/35 transition-colors min-h-comfort"
                          >
                            <td className="py-4 px-4 align-top">
                              {wargaId ? (
                                <Link
                                  to={`/warga/${wargaId}`}
                                  className="text-body font-bold text-primary hover:underline"
                                >
                                  {item.warga?.nama || '-'}
                                </Link>
                              ) : (
                                <span className="text-body font-bold text-ink">
                                  {item.warga?.nama || '-'}
                                </span>
                              )}
                              {umurLabel ? (
                                <p className="text-caption text-ink-soft mt-0.5">
                                  {umurLabel}
                                </p>
                              ) : null}
                            </td>

                            <td className="py-4 px-4 align-top whitespace-nowrap font-medium text-ink">
                              {maskNik(item.warga?.nik)}
                            </td>

                            <td className="py-4 px-4 align-top whitespace-nowrap">
                              <span className="inline-flex items-center px-3 py-1 rounded-sm bg-primary-tint text-primary font-semibold">
                                {LABEL_KATEGORI[kat] || kat || '-'}
                              </span>
                            </td>

                            <td className="py-4 px-4 align-top whitespace-nowrap font-medium text-ink">
                              {formatTanggalSingkat(item.tanggal_periksa)}
                            </td>

                            <td className="py-4 px-4 align-top">
                              <p className="font-semibold text-ink">
                                {hasil.slice(0, 2).join(' • ') || '-'}
                              </p>
                              {hasil.length > 2 ? (
                                <p className="text-caption text-ink-soft mt-0.5">
                                  {hasil.slice(2).join(' • ')}
                                </p>
                              ) : null}
                            </td>

                            <td className="py-4 px-4 align-top whitespace-nowrap">
                              <Chip variant={statusInfo.variant}>
                                {statusInfo.label}
                              </Chip>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )
            ) : null}

            {/* TAB 2: DAFTAR BELUM HADIR */}
            {tabAktif === 'belum-hadir' ? (
              belumHadir.length === 0 ? (
                <KeadaanKosong
                  title="Semua warga sudah diperiksa"
                  description={`Seluruh warga terdaftar pada ${formatNamaBulan(
                    bulan
                  )} ${tahun}${
                    kategori
                      ? ` untuk kategori ${LABEL_KATEGORI[kategori] || kategori}`
                      : ''
                  } sudah memiliki catatan pemeriksaan.`}
                />
              ) : (
                <div className="overflow-x-auto rounded-md border border-cream-dark">
                  <table className="w-full border-collapse text-left">
                    <thead>
                      <tr className="bg-primary text-white text-caption font-semibold">
                        <th className="py-3.5 px-4">Nama Warga</th>
                        <th className="py-3.5 px-4">Kategori</th>
                        <th className="py-3.5 px-4">Alamat / RT-RW</th>
                        <th className="py-3.5 px-4">Nama Orang Tua / Wali</th>
                        <th className="py-3.5 px-4 text-right">Aksi Cepat</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-cream-dark text-caption">
                      {belumHadir.map((warga) => {
                        const umurObj =
                          warga.umur || hitungUmur(warga.tanggal_lahir);
                        const umurRingkas = formatUmurRingkas(
                          umurObj,
                          warga.kategori
                        );

                        return (
                          <tr
                            key={warga.id}
                            className="bg-white even:bg-[#FBF8F0] hover:bg-primary-tint/35 transition-colors min-h-comfort"
                          >
                            <td className="py-4 px-4 align-top">
                              <Link
                                to={`/warga/${warga.id}`}
                                className="text-body font-bold text-primary hover:underline"
                              >
                                {warga.nama}
                              </Link>
                              <p className="text-caption text-ink-soft mt-0.5">
                                NIK: {maskNik(warga.nik)} • {umurRingkas}
                              </p>
                            </td>

                            <td className="py-4 px-4 align-top whitespace-nowrap">
                              <span className="inline-flex items-center px-3 py-1 rounded-sm bg-primary-tint text-primary font-semibold">
                                {LABEL_KATEGORI[warga.kategori] ||
                                  warga.kategori}
                              </span>
                            </td>

                            <td className="py-4 px-4 align-top text-ink font-medium">
                              {formatAlamatRtRw(warga)}
                            </td>

                            <td className="py-4 px-4 align-top text-ink font-medium">
                              {warga.nama_wali || '-'}
                            </td>

                            <td className="py-4 px-4 align-top text-right whitespace-nowrap">
                              <Button
                                variant="outline"
                                size="compact"
                                icon={ClipboardPlus}
                                onClick={() =>
                                  navigate(`/warga/${warga.id}/periksa`)
                                }
                              >
                                Catat Pemeriksaan
                              </Button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )
            ) : null}
          </Kartu>
        </>
      ) : null}
    </div>
  );
}

export default LogbookPage;
