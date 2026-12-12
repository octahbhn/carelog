import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Baby,
  Calendar,
  ChevronRight,
  ClipboardPlus,
  Eye,
  EyeOff,
  MapPin,
  User,
  Users,
} from 'lucide-react';
import ModalDetailPemeriksaan from '../components/pemeriksaan/ModalDetailPemeriksaan';
import GrafikTrenWarga from '../components/warga/GrafikTrenWarga';
import {
  Button,
  Chip,
  Kartu,
  KeadaanKosong,
  PesanError,
  SkeletonCard,
  Spinner,
  Toast,
} from '../components/ui';
import { clearRiwayat, fetchRiwayat } from '../features/pemeriksaan/pemeriksaanSlice';
import { clearWargaDetail, fetchWargaById } from '../features/warga/wargaSlice';
import {
  formatAngkaId,
  formatSelisihAngka,
  formatUmurRingkas,
} from '../utils/formatAngka';
import { formatNamaBulan, formatTanggalSingkat } from '../utils/formatTanggal';
import { maskNik } from '../utils/maskNik';
import { LABEL_KATEGORI, hitungUmur } from '../utils/umur';

const IKON_KATEGORI = {
  bayi_balita: Baby,
  remaja: User,
  usia_produktif: Users,
  lansia: User,
};

function getStatusPemeriksaan(item) {
  const catatanLower = String(item?.catatan || '').toLowerCase();
  if (catatanLower.includes('perlu dicek ulang')) {
    return { variant: 'perhatian', label: 'Perlu dicek ulang' };
  }
  return { variant: 'sukses', label: 'Terisi' };
}

function formatAlamatLengkap(warga) {
  if (!warga) return '-';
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

function getMetrikRingkasan(pemeriksaan, kategori) {
  if (!pemeriksaan) return [];

  const metrik = [
    {
      key: 'bb',
      label: 'Berat Badan',
      nilai:
        pemeriksaan.bb !== null && pemeriksaan.bb !== undefined
          ? formatAngkaId(pemeriksaan.bb)
          : '-',
      satuan: 'kg',
    },
    {
      key: 'tb',
      label: kategori === 'bayi_balita' ? 'Tinggi/Panjang Badan' : 'Tinggi Badan',
      nilai:
        pemeriksaan.tb !== null && pemeriksaan.tb !== undefined
          ? formatAngkaId(pemeriksaan.tb)
          : '-',
      satuan: 'cm',
    },
  ];

  if (kategori === 'bayi_balita') {
    metrik.push(
      {
        key: 'lingkar_kepala',
        label: 'Lingkar Kepala',
        nilai:
          pemeriksaan.lingkar_kepala !== null &&
          pemeriksaan.lingkar_kepala !== undefined
            ? formatAngkaId(pemeriksaan.lingkar_kepala)
            : '-',
        satuan: 'cm',
      },
      {
        key: 'lila',
        label: 'Lingkar Lengan Atas',
        nilai:
          pemeriksaan.lila !== null && pemeriksaan.lila !== undefined
            ? formatAngkaId(pemeriksaan.lila)
            : '-',
        satuan: 'cm',
      }
    );
  } else {
    metrik.push(
      {
        key: 'lingkar_pinggang',
        label: 'Lingkar Pinggang',
        nilai:
          pemeriksaan.lingkar_pinggang !== null &&
          pemeriksaan.lingkar_pinggang !== undefined
            ? formatAngkaId(pemeriksaan.lingkar_pinggang)
            : '-',
        satuan: 'cm',
      },
      {
        key: 'lila',
        label: 'Lingkar Lengan Atas',
        nilai:
          pemeriksaan.lila !== null && pemeriksaan.lila !== undefined
            ? formatAngkaId(pemeriksaan.lila)
            : '-',
        satuan: 'cm',
      }
    );
  }

  if (kategori === 'usia_produktif' || kategori === 'lansia') {
    metrik.push({
      key: 'tensi',
      label: 'Tekanan Darah',
      nilai:
        pemeriksaan.sistolik !== null &&
        pemeriksaan.sistolik !== undefined &&
        pemeriksaan.diastolik !== null &&
        pemeriksaan.diastolik !== undefined
          ? `${pemeriksaan.sistolik}/${pemeriksaan.diastolik}`
          : '-',
      satuan: 'mmHg',
    });
  }

  return metrik;
}

function buatKalimatSelisih(terakhir, sebelumnya) {
  if (!terakhir) return '';
  if (!sebelumnya) {
    return 'Ini merupakan catatan pemeriksaan pertama yang tersimpan.';
  }

  if (
    terakhir.bb !== null &&
    terakhir.bb !== undefined &&
    sebelumnya.bb !== null &&
    sebelumnya.bb !== undefined
  ) {
    const selisih = Number(terakhir.bb) - Number(sebelumnya.bb);
    if (Math.abs(selisih) < 0.001) {
      return 'Berat badan tetap sama dibanding bulan lalu.';
    }
    const arah = selisih > 0 ? 'naik' : 'turun';
    return `Berat badan ${arah} ${formatSelisihAngka(selisih)} kg dibanding bulan lalu.`;
  }

  return `Pemeriksaan sebelumnya tercatat pada ${formatNamaBulan(
    sebelumnya.periode_bulan
  )} ${sebelumnya.periode_tahun}.`;
}

function formatRingkasanBarisRiwayat(item, kategori) {
  const parts = [];
  if (item.bb !== null && item.bb !== undefined) {
    parts.push(`Berat Badan: ${formatAngkaId(item.bb)} kg`);
  }
  if (item.tb !== null && item.tb !== undefined) {
    parts.push(`Tinggi Badan: ${formatAngkaId(item.tb)} cm`);
  }
  if (
    (kategori === 'usia_produktif' || kategori === 'lansia') &&
    item.sistolik !== null &&
    item.diastolik !== null
  ) {
    parts.push(`Tekanan Darah: ${item.sistolik}/${item.diastolik} mmHg`);
  }
  if (kategori === 'bayi_balita' && item.lingkar_kepala !== null) {
    parts.push(`Lingkar Kepala: ${formatAngkaId(item.lingkar_kepala)} cm`);
  }
  return parts.join(' • ') || 'Ketuk untuk melihat detail pengukuran';
}

export function ProfilWargaPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const {
    detail: warga,
    detailStatus,
    detailError,
  } = useSelector((state) => state.warga);

  const {
    riwayat,
    listStatus: riwayatStatus,
    error: riwayatError,
  } = useSelector((state) => state.pemeriksaan);

  const [nikTerbuka, setNikTerbuka] = useState(false);
  const [detailModalData, setDetailModalData] = useState(null);
  const [toastOpen, setToastOpen] = useState(() =>
    Boolean(location.state?.toastSuccess)
  );
  const [toastMessage] = useState(() => location.state?.toastSuccess || '');

  useEffect(() => {
    dispatch(fetchWargaById(id));
    dispatch(fetchRiwayat(id));

    return () => {
      dispatch(clearWargaDetail());
      dispatch(clearRiwayat());
    };
  }, [dispatch, id]);

  const muatUlang = () => {
    dispatch(fetchWargaById(id));
    dispatch(fetchRiwayat(id));
  };

  const pemeriksaanTerakhir = useMemo(() => {
    if (riwayat.length > 0) return riwayat[0];
    return warga?.pemeriksaan_terakhir || null;
  }, [riwayat, warga]);

  const pemeriksaanSebelumnya = riwayat.length > 1 ? riwayat[1] : null;

  if (detailStatus === 'loading' && !warga) {
    return (
      <div className="flex flex-col gap-5">
        <Spinner label="Sedang memuat profil warga…" />
        <SkeletonCard />
        <SkeletonCard />
      </div>
    );
  }

  if (detailStatus === 'failed') {
    return (
      <div className="flex flex-col gap-5">
        <div>
          <Link
            to="/warga"
            className="inline-flex items-center gap-2 min-h-[48px] px-3 rounded-md text-body font-semibold text-primary hover:bg-primary-tint/60 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 shrink-0" strokeWidth={2.25} aria-hidden="true" />
            <span>Kembali ke Pencarian</span>
          </Link>
        </div>
        <PesanError
          title="Gagal Memuat Profil Warga"
          message={detailError || 'Data warga tidak dapat dimuat.'}
          onRetry={muatUlang}
        />
      </div>
    );
  }

  if (!warga) return null;

  const IkonKategori = IKON_KATEGORI[warga.kategori] || User;
  const umurObj = warga.umur || hitungUmur(warga.tanggal_lahir);
  const umurRingkas = formatUmurRingkas(umurObj, warga.kategori);
  const sudahDiperiksaBulanIni = Boolean(warga.sudah_diperiksa_bulan_ini);
  const metrikTerakhir = getMetrikRingkasan(pemeriksaanTerakhir, warga.kategori);
  const statusTerakhir = getStatusPemeriksaan(pemeriksaanTerakhir);
  const kalimatSelisih = buatKalimatSelisih(pemeriksaanTerakhir, pemeriksaanSebelumnya);

  const handleAksiUtama = () => {
    if (sudahDiperiksaBulanIni) {
      const target = warga.pemeriksaan_bulan_ini || pemeriksaanTerakhir;
      if (target) {
        setDetailModalData(target);
        return;
      }
    }
    navigate(`/warga/${warga.id}/periksa`);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Notifikasi sukses dari registrasi warga baru */}
      {toastOpen ? (
        <Toast
          open={toastOpen}
          title="✔ Data berhasil disimpan"
          message={toastMessage}
          duration={6000}
          onClose={() => setToastOpen(false)}
          className="max-w-full bg-success-bg/60 border-success/40"
        />
      ) : null}

      {/* Tombol Kembali ke Pencarian */}
      <div>
        <Link
          to="/warga"
          className="inline-flex items-center gap-2 min-h-[48px] px-3 rounded-md text-body font-semibold text-primary hover:bg-primary-tint/60 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 shrink-0" strokeWidth={2.25} aria-hidden="true" />
          <span>Kembali ke Pencarian</span>
        </Link>
      </div>

      {/* Kartu Identitas Warga */}
      <Kartu className="p-6 flex flex-col gap-5">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 rounded-lg bg-primary-tint text-primary flex items-center justify-center shrink-0">
              <IkonKategori className="w-8 h-8" strokeWidth={2.25} aria-hidden="true" />
            </div>

            <div className="flex flex-col gap-2">
              <h1 className="text-h1 font-bold text-primary">{warga.nama}</h1>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center px-3 py-1 rounded-sm bg-primary-tint text-primary text-caption font-semibold">
                  {LABEL_KATEGORI[warga.kategori] || warga.kategori}
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-sm bg-cream text-ink-soft border border-cream-dark text-caption font-medium">
                  {warga.jenis_kelamin === 'L' ? 'Laki-laki' : 'Perempuan'}
                </span>
                {sudahDiperiksaBulanIni ? (
                  <Chip variant="sukses">Terisi</Chip>
                ) : (
                  <Chip variant="kosong">Belum diukur</Chip>
                )}
              </div>
            </div>
          </div>

          <div className="shrink-0">
            <Button
              variant="primary"
              icon={sudahDiperiksaBulanIni ? Eye : ClipboardPlus}
              onClick={handleAksiUtama}
            >
              {sudahDiperiksaBulanIni
                ? 'Lihat Pemeriksaan Bulan Ini'
                : 'Catat Pemeriksaan Bulan Ini'}
            </Button>
          </div>
        </div>

        {/* Rincian Identitas */}
        <div className="rounded-md bg-[#FBF8F0] border border-cream-dark p-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="flex flex-col gap-1.5">
            <p className="text-caption text-ink-soft">
              Nomor Induk Kependudukan (NIK)
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-body font-bold text-ink tracking-wide">
                {nikTerbuka ? warga.nik : maskNik(warga.nik)}
              </p>
              <button
                type="button"
                onClick={() => setNikTerbuka((prev) => !prev)}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1 rounded-md border border-primary text-primary bg-white hover:bg-primary-tint/50 text-caption font-semibold transition-colors"
              >
                {nikTerbuka ? (
                  <>
                    <EyeOff className="w-4 h-4 shrink-0" strokeWidth={2.25} aria-hidden="true" />
                    <span>Sembunyikan NIK</span>
                  </>
                ) : (
                  <>
                    <Eye className="w-4 h-4 shrink-0" strokeWidth={2.25} aria-hidden="true" />
                    <span>Tampilkan NIK</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div>
            <p className="text-caption text-ink-soft">Umur &amp; Tanggal Lahir</p>
            <p className="text-body font-semibold text-ink mt-1">
              {umurRingkas}
              {umurObj.label && umurObj.label !== umurRingkas
                ? ` (${umurObj.label})`
                : ''}
            </p>
            <p className="text-caption text-ink-soft">
              Lahir: {formatTanggalSingkat(warga.tanggal_lahir)}
            </p>
          </div>

          <div>
            <p className="text-caption text-ink-soft">Alamat / Domisili</p>
            <p className="text-body font-semibold text-ink mt-1 flex items-start gap-1.5">
              <MapPin className="w-5 h-5 text-primary shrink-0 mt-1" strokeWidth={2.25} aria-hidden="true" />
              <span>{formatAlamatLengkap(warga)}</span>
            </p>
          </div>

          {warga.kategori === 'bayi_balita' || warga.nama_wali ? (
            <div>
              <p className="text-caption text-ink-soft">Nama Orang Tua / Wali</p>
              <p className="text-body font-semibold text-ink mt-1">
                {warga.nama_wali || '-'}
              </p>
            </div>
          ) : null}
        </div>
      </Kartu>

      {/* Kondisi Loading Riwayat */}
      {riwayatStatus === 'loading' && riwayat.length === 0 ? (
        <div className="flex flex-col gap-4">
          <Spinner label="Sedang memuat riwayat pemeriksaan…" />
          <SkeletonCard />
        </div>
      ) : null}

      {/* Kondisi Error Riwayat */}
      {riwayatStatus === 'failed' ? (
        <PesanError
          title="Gagal Memuat Riwayat Pemeriksaan"
          message={riwayatError || 'Riwayat pemeriksaan belum dapat diambil.'}
          onRetry={() => dispatch(fetchRiwayat(id))}
        />
      ) : null}

      {/* Kondisi Kosong: Belum Ada Riwayat */}
      {riwayatStatus === 'succeeded' && !pemeriksaanTerakhir ? (
        <KeadaanKosong
          title="Belum ada riwayat pemeriksaan"
          description="Belum ada riwayat. Data akan muncul setelah pemeriksaan pertama."
        />
      ) : null}

      {/* Ringkasan Pemeriksaan Terakhir */}
      {pemeriksaanTerakhir ? (
        <Kartu className="p-6 flex flex-col gap-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h2 className="text-h2 font-semibold text-ink">
                Ringkasan Pemeriksaan Terakhir
              </h2>
              <p className="text-caption text-ink-soft mt-1 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-primary shrink-0" strokeWidth={2.25} aria-hidden="true" />
                <span>
                  {formatTanggalSingkat(pemeriksaanTerakhir.tanggal_periksa)} • Periode{' '}
                  {formatNamaBulan(pemeriksaanTerakhir.periode_bulan)}{' '}
                  {pemeriksaanTerakhir.periode_tahun}
                </span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Chip variant={statusTerakhir.variant}>{statusTerakhir.label}</Chip>
              <Button
                variant="outline"
                size="compact"
                icon={Eye}
                onClick={() => setDetailModalData(pemeriksaanTerakhir)}
              >
                Lihat Detail
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {metrikTerakhir.map((item) => (
              <div
                key={item.key}
                className="rounded-md bg-[#FBF8F0] border border-cream-dark p-4 flex flex-col justify-between gap-2"
              >
                <p className="text-caption font-semibold text-ink-soft">{item.label}</p>
                <p className="flex items-baseline gap-2">
                  <span className="text-display font-bold text-primary">
                    {item.nilai}
                  </span>
                  <span className="text-body font-semibold text-ink-soft">
                    {item.satuan}
                  </span>
                </p>
              </div>
            ))}
          </div>

          {warga.kategori === 'bayi_balita' &&
          pemeriksaanTerakhir.imunisasi_diberikan !== null &&
          pemeriksaanTerakhir.imunisasi_diberikan !== undefined ? (
            <div className="rounded-md bg-[#FBF8F0] border border-cream-dark px-4 py-3 text-caption text-ink">
              <span className="font-semibold text-ink-soft">Status Suntik Imunisasi: </span>
              <span className="font-semibold text-ink">
                {pemeriksaanTerakhir.imunisasi_diberikan
                  ? `Diberikan${
                      pemeriksaanTerakhir.jenis_imunisasi
                        ? ` (${pemeriksaanTerakhir.jenis_imunisasi})`
                        : ''
                    }`
                  : 'Tidak diberikan bulan ini'}
              </span>
            </div>
          ) : null}

          {kalimatSelisih ? (
            <div className="rounded-md bg-primary-tint/60 border border-primary/20 px-4 py-3.5">
              <p className="text-body font-medium text-ink">{kalimatSelisih}</p>
            </div>
          ) : null}
        </Kartu>
      ) : null}

      {/* Grafik Tren Recharts */}
      {riwayat.length > 0 ? (
        <GrafikTrenWarga riwayat={riwayat} kategori={warga.kategori} />
      ) : null}

      {/* Daftar Riwayat Pemeriksaan Per Bulan */}
      {riwayat.length > 0 ? (
        <Kartu className="p-6 flex flex-col gap-4">
          <div>
            <h2 className="text-h2 font-semibold text-ink">
              Riwayat Pemeriksaan Per Bulan
            </h2>
            <p className="text-caption text-ink-soft mt-1">
              Urut dari bulan terbaru. Pilih salah satu bulan untuk membuka detail pengukuran.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            {riwayat.map((item) => {
              const statusItem = getStatusPemeriksaan(item);
              const periodeLabel = `${formatNamaBulan(item.periode_bulan)} ${
                item.periode_tahun
              }`;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setDetailModalData(item)}
                  className="w-full text-left rounded-md border border-cream-dark bg-[#FBF8F0] hover:bg-primary-tint/40 hover:border-primary px-5 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 transition-colors min-h-[56px]"
                >
                  <div className="flex flex-col gap-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="text-h3 font-bold text-primary">
                        {periodeLabel}
                      </span>
                      <span className="text-caption text-ink-soft">
                        • {formatTanggalSingkat(item.tanggal_periksa)}
                      </span>
                      <Chip variant={statusItem.variant}>{statusItem.label}</Chip>
                    </div>
                    <p className="text-body text-ink">
                      {formatRingkasanBarisRiwayat(item, warga.kategori)}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-body font-semibold text-primary shrink-0">
                    <span>Lihat Detail</span>
                    <ChevronRight className="w-5 h-5" strokeWidth={2.25} aria-hidden="true" />
                  </span>
                </button>
              );
            })}
          </div>
        </Kartu>
      ) : null}

      {/* Modal Detail Pemeriksaan */}
      <ModalDetailPemeriksaan
        open={Boolean(detailModalData)}
        pemeriksaan={detailModalData}
        warga={warga}
        onClose={() => setDetailModalData(null)}
      />
    </div>
  );
}

export default ProfilWargaPage;
