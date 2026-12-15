import { useEffect, useReducer, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Baby,
  Check,
  ClipboardCheck,
  Info,
  Save,
  User,
  Users,
} from 'lucide-react';
import {
  Button,
  Chip,
  Dialog,
  FieldAngka,
  Input,
  Kartu,
  PesanError,
  SelectTanggal,
  SkeletonCard,
  Spinner,
  Stepper,
  Toast,
} from '../components/ui';
import {
  clearPemeriksaanMutation,
  createPemeriksaan,
} from '../features/pemeriksaan/pemeriksaanSlice';
import api from '../services/api';
import { formatAngkaId, formatUmurRingkas } from '../utils/formatAngka';
import { formatNamaBulan, formatTanggalSingkat } from '../utils/formatTanggal';
import { maskNik } from '../utils/maskNik';
import { LABEL_KATEGORI, hitungUmur } from '../utils/umur';
import {
  BATAS_WAJAR,
  FIELD_METRIK_KATEGORI,
  deteksiPeringatanPerubahan,
  validasiInputPemeriksaan,
} from '../utils/validasi';

const LANGKAH_PERIKSA = [
  'Konfirmasi Identitas',
  'Input Pengukuran',
  'Ringkasan & Simpan',
];

const IKON_KATEGORI = {
  bayi_balita: Baby,
  remaja: User,
  usia_produktif: Users,
  lansia: User,
};

const DEMO_WARGA_PERIKSA = {
  1: {
    id: 1,
    nik: '3578010101850001',
    nama: 'Agus Setiawan',
    jenis_kelamin: 'L',
    tanggal_lahir: '1985-01-01',
    kategori: 'usia_produktif',
    alamat: 'Jl. Made Raya No. 10',
    rt: 1,
    rw: 3,
    nama_wali: null,
    sudah_diperiksa_bulan_ini: false,
    pemeriksaan_terakhir: { bb: 61.5, tb: 160.5, sistolik: 118, diastolik: 78 },
  },
  3: {
    id: 3,
    nik: '3578010301220003',
    nama: 'Nadia Putri',
    jenis_kelamin: 'P',
    tanggal_lahir: '2022-10-01',
    kategori: 'bayi_balita',
    alamat: 'Jl. Made Selatan No. 9',
    rt: 1,
    rw: 3,
    nama_wali: 'Ibu Maya',
    sudah_diperiksa_bulan_ini: false,
    pemeriksaan_terakhir: { bb: 12.1, tb: 87.0, lingkar_kepala: 47.8, lila: 15.0 },
  },
  4: {
    id: 4,
    nik: '3578010403100004',
    nama: 'Dimas Pratama',
    jenis_kelamin: 'L',
    tanggal_lahir: '2010-03-04',
    kategori: 'remaja',
    alamat: 'Jl. Made Timur No. 7',
    rt: 3,
    rw: 3,
    nama_wali: null,
    sudah_diperiksa_bulan_ini: false,
    pemeriksaan_terakhir: { bb: 47.5, tb: 157.5, lingkar_pinggang: 68.0, lila: 23.0 },
  },
  6: {
    id: 6,
    nik: '3578010605240006',
    nama: 'Arka Pratama Putra',
    jenis_kelamin: 'L',
    tanggal_lahir: '2024-05-12',
    kategori: 'bayi_balita',
    alamat: 'Jl. Made Barat No. 4',
    rt: 1,
    rw: 3,
    nama_wali: 'Ibu Rina Kusuma',
    sudah_diperiksa_bulan_ini: false,
    pemeriksaan_terakhir: { bb: 11.4, tb: 84.0, lingkar_kepala: 47.2, lila: 15.2 },
  },
  7: {
    id: 7,
    nik: '3578010709110007',
    nama: 'Ayu Lestari',
    jenis_kelamin: 'P',
    tanggal_lahir: '2011-09-09',
    kategori: 'remaja',
    alamat: 'Jl. Made Selatan No. 15',
    rt: 2,
    rw: 3,
    nama_wali: null,
    sudah_diperiksa_bulan_ini: false,
    pemeriksaan_terakhir: null,
  },
  8: {
    id: 8,
    nik: '3578010804880008',
    nama: 'Dwi Prasetyo',
    jenis_kelamin: 'L',
    tanggal_lahir: '1988-04-12',
    kategori: 'usia_produktif',
    alamat: 'Jl. Made Tengah No. 11',
    rt: 3,
    rw: 3,
    nama_wali: null,
    sudah_diperiksa_bulan_ini: false,
    pemeriksaan_terakhir: { bb: 72.0, tb: 170.0, sistolik: 120, diastolik: 80 },
  },
  9: {
    id: 9,
    nik: '3578010902580009',
    nama: 'Mbah Karso',
    jenis_kelamin: 'L',
    tanggal_lahir: '1958-02-14',
    kategori: 'lansia',
    alamat: 'Jl. Made Utara No. 8',
    rt: 4,
    rw: 3,
    nama_wali: null,
    sudah_diperiksa_bulan_ini: false,
    pemeriksaan_terakhir: { bb: 54.0, tb: 162.0, sistolik: 130, diastolik: 82 },
  },
};

function getDemoWarga(id) {
  const numId = Number(id);
  const base = DEMO_WARGA_PERIKSA[numId] || {
    id: Number.isFinite(numId) && numId > 0 ? numId : 1,
    nik: '3578010101900099',
    nama: `Warga Demo #${id}`,
    jenis_kelamin: 'P',
    tanggal_lahir: '1990-05-10',
    kategori: 'usia_produktif',
    alamat: 'Jl. Made RW 03',
    rt: 1,
    rw: 3,
    nama_wali: null,
    sudah_diperiksa_bulan_ini: false,
    pemeriksaan_terakhir: null,
  };
  return {
    ...base,
    umur: hitungUmur(base.tanggal_lahir),
  };
}

function getTodayInfo() {
  const now = new Date();
  const y = now.getFullYear();
  const m = now.getMonth() + 1;
  const d = String(now.getDate()).padStart(2, '0');
  return {
    todayIso: `${y}-${String(m).padStart(2, '0')}-${d}`,
    bulan: m,
    tahun: y,
  };
}

function formatAlamatRingkas(warga) {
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

function createInitialState(todayIso) {
  return {
    step: 1,
    form: {
      tanggal_periksa: todayIso,
      bb: '',
      tb: '',
      lingkar_kepala: '',
      lila: '',
      lingkar_pinggang: '',
      sistolik: '',
      diastolik: '',
      imunisasi_diberikan: null,
      jenis_imunisasi: '',
      catatan: '',
    },
    fieldErrors: {},
    peringatanPerubahan: [],
    peringatanDikonfirmasi: false,
    hasilSimpan: null,
  };
}

function formReducer(state, action) {
  switch (action.type) {
    case 'SET_STEP':
      return { ...state, step: action.step };
    case 'SET_FIELD': {
      const nextErrors = { ...state.fieldErrors };
      delete nextErrors[action.name];
      if (action.name === 'diastolik') delete nextErrors.sistolik;
      return {
        ...state,
        form: {
          ...state.form,
          [action.name]: action.value,
          ...(action.name === 'imunisasi_diberikan' && action.value === false
            ? { jenis_imunisasi: '' }
            : {}),
        },
        fieldErrors: nextErrors,
        peringatanPerubahan: [],
        peringatanDikonfirmasi: false,
      };
    }
    case 'SET_ERRORS':
      return { ...state, fieldErrors: action.errors || {} };
    case 'SET_WARNINGS':
      return {
        ...state,
        peringatanPerubahan: action.warnings || [],
      };
    case 'SET_WARNING_CONFIRMED':
      return {
        ...state,
        peringatanDikonfirmasi: Boolean(action.confirmed),
      };
    case 'SET_SAVED_RESULT':
      return {
        ...state,
        hasilSimpan: action.payload,
      };
    default:
      return state;
  }
}

export function PeriksaWargaPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [todayInfo] = useState(() => getTodayInfo());
  const [state, localDispatch] = useReducer(
    formReducer,
    todayInfo.todayIso,
    createInitialState
  );

  const [wargaState, setWargaState] = useState({
    loading: true,
    warga: null,
    error: null,
    isDemo: false,
  });
  const [konfirmasiBuka, setKonfirmasiBuka] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  const { mutationStatus } = useSelector((s) => s.pemeriksaan);

  useEffect(() => {
    dispatch(clearPemeriksaanMutation());
    let ignore = false;

    api
      .get(`/warga/${id}`)
      .then((res) => {
        if (ignore) return;
        setWargaState({
          loading: false,
          warga: res.data?.warga || null,
          error: null,
          isDemo: false,
        });
      })
      .catch((err) => {
        if (ignore) return;
        const status = err?.response?.status;
        if (status === 400 || status === 404) {
          setWargaState({
            loading: false,
            warga: null,
            error:
              err?.response?.data?.message || 'Data warga tidak ditemukan.',
            isDemo: false,
          });
          return;
        }
        // Fallback mode demo jika server/database offline
        setWargaState({
          loading: false,
          warga: getDemoWarga(id),
          error: null,
          isDemo: true,
        });
      });

    return () => {
      ignore = true;
    };
  }, [dispatch, id]);

  const warga = wargaState.warga;
  const sedangMenyimpan = mutationStatus === 'loading';

  const handleLanjutDariPengukuran = () => {
    if (!warga) return;
    const { valid, errors, cleanData } = validasiInputPemeriksaan(
      warga.kategori,
      state.form,
      todayInfo.todayIso
    );

    if (!valid) {
      localDispatch({ type: 'SET_ERRORS', errors });
      return;
    }

    const warnings = deteksiPeringatanPerubahan(
      warga.kategori,
      cleanData,
      warga.pemeriksaan_terakhir
    );

    if (warnings.length > 0 && !state.peringatanDikonfirmasi) {
      localDispatch({ type: 'SET_WARNINGS', warnings });
      return;
    }

    localDispatch({ type: 'SET_ERRORS', errors: {} });
    localDispatch({ type: 'SET_WARNINGS', warnings });
    localDispatch({ type: 'SET_STEP', step: 3 });
  };

  const handleKonfirmasiSimpan = async () => {
    if (!warga) return;
    const { valid, errors, cleanData } = validasiInputPemeriksaan(
      warga.kategori,
      state.form,
      todayInfo.todayIso
    );

    if (!valid) {
      setKonfirmasiBuka(false);
      localDispatch({ type: 'SET_ERRORS', errors });
      localDispatch({ type: 'SET_STEP', step: 2 });
      return;
    }

    const payload = {
      warga_id: Number(warga.id),
      periode_bulan: todayInfo.bulan,
      periode_tahun: todayInfo.tahun,
      ...cleanData,
    };

    try {
      const hasil = await dispatch(createPemeriksaan(payload)).unwrap();
      setKonfirmasiBuka(false);
      setSubmitError(null);

      const semuaPeringatan = [
        ...state.peringatanPerubahan,
        ...(hasil.warnings || []),
      ];
      const catatanLower = String(cleanData.catatan || '').toLowerCase();
      const perluCekUlang =
        semuaPeringatan.length > 0 ||
        catatanLower.includes('perlu dicek ulang');

      localDispatch({
        type: 'SET_SAVED_RESULT',
        payload: {
          data: hasil.data || payload,
          message: hasil.message,
          warnings: semuaPeringatan,
          isDemo: hasil.isDemoFallback,
          statusNetral: perluCekUlang ? 'perhatian' : 'sukses',
        },
      });
    } catch (err) {
      setKonfirmasiBuka(false);
      setSubmitError(err);
      if (err?.errors && typeof err.errors === 'object') {
        localDispatch({ type: 'SET_ERRORS', errors: err.errors });
      }
    }
  };

  if (wargaState.loading) {
    return (
      <div className="flex flex-col gap-5 max-w-4xl mx-auto">
        <Spinner label="Sedang memuat data warga untuk pemeriksaan…" />
        <SkeletonCard />
      </div>
    );
  }

  if (wargaState.error || !warga) {
    return (
      <div className="flex flex-col gap-5 max-w-4xl mx-auto">
        <div>
          <Link
            to="/warga?mode=periksa"
            className="inline-flex items-center gap-2 min-h-[48px] px-3 rounded-md text-body font-semibold text-primary hover:bg-primary-tint/60 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 shrink-0" strokeWidth={2.25} aria-hidden="true" />
            <span>Pilih Warga Lain</span>
          </Link>
        </div>

        <PesanError
          title="Gagal Memuat Data Warga"
          message={wargaState.error || 'Data warga tidak ditemukan.'}
          onRetry={() => navigate('/warga?mode=periksa')}
          retryLabel="Kembali ke Daftar Warga"
        />
      </div>
    );
  }

  const IkonKategori = IKON_KATEGORI[warga.kategori] || User;
  const umurObj = warga.umur || hitungUmur(warga.tanggal_lahir);
  const umurRingkas = formatUmurRingkas(umurObj, warga.kategori);
  const fieldsKategori =
    FIELD_METRIK_KATEGORI[warga.kategori] || FIELD_METRIK_KATEGORI.bayi_balita;
  const boundsKategori = BATAS_WAJAR[warga.kategori] || BATAS_WAJAR.bayi_balita;
  const periodeLabel = `${formatNamaBulan(todayInfo.bulan)} ${todayInfo.tahun}`;

  // Tampilan setelah simpan berhasil
  if (state.hasilSimpan) {
    const isPerhatian = state.hasilSimpan.statusNetral === 'perhatian';
    return (
      <div className="flex flex-col gap-6 max-w-4xl mx-auto">
        <Toast
          open
          title="✔ Data berhasil disimpan"
          message={state.hasilSimpan.message}
          duration={6000}
          className="max-w-full bg-success-bg/60 border-success/40"
        />

        <Kartu className="p-6 flex flex-col gap-5">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-cream-dark pb-4">
            <div>
              <p className="text-caption font-semibold text-primary">
                Periode {periodeLabel}
              </p>
              <h1 className="text-h1 font-bold text-primary mt-1">
                Pemeriksaan Tersimpan
              </h1>
              <p className="text-body text-ink-soft mt-1">
                Catatan pemeriksaan bulan berjalan untuk <strong>{warga.nama}</strong> sudah direkam.
              </p>
            </div>

            <Chip variant={isPerhatian ? 'perhatian' : 'sukses'}>
              {isPerhatian ? 'Perlu dicek ulang' : 'Terisi'}
            </Chip>
          </div>

          <div className="rounded-md bg-[#FBF8F0] border border-cream-dark p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <p className="text-caption text-ink-soft">Nama Warga</p>
              <p className="text-body font-bold text-ink">{warga.nama}</p>
            </div>
            <div>
              <p className="text-caption text-ink-soft">Kategori</p>
              <p className="text-body font-semibold text-primary">
                {LABEL_KATEGORI[warga.kategori] || warga.kategori}
              </p>
            </div>
            <div>
              <p className="text-caption text-ink-soft">Tanggal Periksa</p>
              <p className="text-body font-semibold text-ink">
                {formatTanggalSingkat(state.hasilSimpan.data?.tanggal_periksa)}
              </p>
            </div>
            {fieldsKategori.map((key) => {
              const cfg = boundsKategori[key];
              const nilai = state.hasilSimpan.data?.[key];
              return (
                <div key={key}>
                  <p className="text-caption text-ink-soft">{cfg.label}</p>
                  <p className="text-body font-bold text-primary">
                    {nilai !== null && nilai !== undefined
                      ? `${formatAngkaId(nilai)} ${cfg.satuan}`
                      : '-'}
                  </p>
                </div>
              );
            })}
          </div>

          {state.hasilSimpan.warnings?.length > 0 ? (
            <div className="rounded-md bg-warning-bg border border-warning/40 p-4 flex items-start gap-3">
              <AlertTriangle
                className="w-5 h-5 text-warning shrink-0 mt-0.5"
                strokeWidth={2.25}
                aria-hidden="true"
              />
              <div className="text-caption text-ink">
                <p className="font-semibold">Catatan Perubahan Besar:</p>
                <ul className="list-disc pl-5 mt-1 space-y-1">
                  {state.hasilSimpan.warnings.map((w, idx) => (
                    <li key={idx}>{w}</li>
                  ))}
                </ul>
              </div>
            </div>
          ) : null}

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button
              variant="primary"
              onClick={() => navigate(`/warga/${warga.id}`)}
            >
              Kembali ke Profil Warga
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate('/logbook')}
            >
              Buka Logbook Bulanan
            </Button>
          </div>
        </Kartu>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto">
      {/* Tautan kembali */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to={`/warga/${warga.id}`}
          className="inline-flex items-center gap-2 min-h-[48px] px-3 rounded-md text-body font-semibold text-primary hover:bg-primary-tint/60 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 shrink-0" strokeWidth={2.25} aria-hidden="true" />
          <span>Kembali ke Profil Warga</span>
        </Link>
      </div>

      {/* Header Ringkasan Identitas Warga + Stepper */}
      <Kartu className="p-6 flex flex-col gap-5">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-cream-dark pb-4">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-md bg-primary-tint text-primary flex items-center justify-center shrink-0">
              <IkonKategori className="w-7 h-7" strokeWidth={2.25} aria-hidden="true" />
            </div>
            <div>
              <p className="text-caption font-semibold text-primary">
                Pemeriksaan Bulan {periodeLabel}
              </p>
              <h1 className="text-h1 font-bold text-primary mt-0.5">
                {warga.nama}
              </h1>
              <div className="flex flex-wrap items-center gap-2 mt-1.5 text-caption text-ink-soft">
                <span className="px-2.5 py-0.5 rounded-sm bg-primary-tint text-primary font-semibold">
                  {LABEL_KATEGORI[warga.kategori] || warga.kategori}
                </span>
                <span>NIK: {maskNik(warga.nik)}</span>
                <span>•</span>
                <span>
                  Usia: {umurRingkas} (Lahir: {formatTanggalSingkat(warga.tanggal_lahir)})
                </span>
              </div>
            </div>
          </div>

          <div className="shrink-0">
            {warga.sudah_diperiksa_bulan_ini ? (
              <Chip variant="sukses">Terisi</Chip>
            ) : (
              <Chip variant="kosong">Belum diukur</Chip>
            )}
          </div>
        </div>

        {wargaState.isDemo ? (
          <div className="rounded-md bg-primary-tint/60 border border-primary/20 px-4 py-3 flex items-start gap-3">
            <Info className="w-5 h-5 text-primary shrink-0 mt-0.5" strokeWidth={2.25} aria-hidden="true" />
            <p className="text-caption text-ink">
              Mode pratinjau demo: identitas warga dimuat dari data demo karena koneksi server tidak tersedia.
            </p>
          </div>
        ) : null}

        {warga.sudah_diperiksa_bulan_ini ? (
          <div
            role="status"
            className="rounded-md bg-warning-bg border border-warning/40 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
          >
            <p className="text-caption text-ink font-medium">
              Warga ini sudah memiliki catatan pemeriksaan untuk bulan {periodeLabel}. Satu warga hanya dapat memiliki satu catatan per bulan.
            </p>
            <Button
              variant="outline"
              size="compact"
              onClick={() => navigate(`/warga/${warga.id}`)}
              className="shrink-0"
            >
              Lihat di Profil
            </Button>
          </div>
        ) : null}

        <Stepper steps={LANGKAH_PERIKSA} currentStep={state.step} />
      </Kartu>

      {submitError ? (
        <PesanError
          title="Gagal Menyimpan Pemeriksaan"
          message={
            submitError.message ||
            'Terjadi kesalahan saat menyimpan data pemeriksaan.'
          }
          errors={submitError.errors}
        />
      ) : null}

      {/* LANGKAH 1: KONFIRMASI IDENTITAS */}
      {state.step === 1 ? (
        <Kartu className="p-6 flex flex-col gap-5">
          <div>
            <h2 className="text-h2 font-semibold text-ink">
              1. Konfirmasi Identitas Warga
            </h2>
            <p className="text-caption text-ink-soft mt-1">
              Pastikan warga yang hadir sesuai dengan profil di bawah sebelum mencatat hasil pengukuran.
            </p>
          </div>

          <div className="rounded-md bg-[#FBF8F0] border border-cream-dark p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <p className="text-caption text-ink-soft">Nama Lengkap</p>
              <p className="text-body font-bold text-ink">{warga.nama}</p>
            </div>
            <div>
              <p className="text-caption text-ink-soft">NIK</p>
              <p className="text-body font-semibold text-ink">
                {maskNik(warga.nik)}
              </p>
            </div>
            <div>
              <p className="text-caption text-ink-soft">Jenis Kelamin</p>
              <p className="text-body font-semibold text-ink">
                {warga.jenis_kelamin === 'L' ? 'Laki-laki' : 'Perempuan'}
              </p>
            </div>
            <div>
              <p className="text-caption text-ink-soft">Kategori Sasaran</p>
              <p className="text-body font-semibold text-primary">
                {LABEL_KATEGORI[warga.kategori] || warga.kategori}
              </p>
            </div>
            <div>
              <p className="text-caption text-ink-soft">Tanggal Lahir &amp; Usia</p>
              <p className="text-body font-semibold text-ink">
                {formatTanggalSingkat(warga.tanggal_lahir)} ({umurRingkas})
              </p>
            </div>
            <div>
              <p className="text-caption text-ink-soft">Alamat / Domisili</p>
              <p className="text-body font-semibold text-ink">
                {formatAlamatRingkas(warga)}
              </p>
            </div>
            {warga.kategori === 'bayi_balita' ? (
              <div className="sm:col-span-2">
                <p className="text-caption text-ink-soft">Nama Orang Tua / Wali</p>
                <p className="text-body font-semibold text-ink">
                  {warga.nama_wali || '-'}
                </p>
              </div>
            ) : null}
          </div>

          {warga.pemeriksaan_terakhir ? (
            <div className="rounded-md bg-primary-tint/50 border border-primary/20 p-4">
              <p className="text-caption font-semibold text-primary">
                Catatan Terakhir Bulan Sebelumnya
              </p>
              <p className="text-body text-ink mt-1">
                {[
                  warga.pemeriksaan_terakhir.bb !== null &&
                  warga.pemeriksaan_terakhir.bb !== undefined
                    ? `Berat Badan: ${formatAngkaId(warga.pemeriksaan_terakhir.bb)} kg`
                    : null,
                  warga.pemeriksaan_terakhir.tb !== null &&
                  warga.pemeriksaan_terakhir.tb !== undefined
                    ? `Tinggi Badan: ${formatAngkaId(warga.pemeriksaan_terakhir.tb)} cm`
                    : null,
                  warga.pemeriksaan_terakhir.sistolik !== null &&
                  warga.pemeriksaan_terakhir.sistolik !== undefined &&
                  warga.pemeriksaan_terakhir.diastolik !== null
                    ? `Tekanan Darah: ${warga.pemeriksaan_terakhir.sistolik}/${warga.pemeriksaan_terakhir.diastolik} mmHg`
                    : null,
                ]
                  .filter(Boolean)
                  .join(' • ')}
              </p>
            </div>
          ) : null}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-cream-dark">
            <Button
              variant="outline"
              onClick={() => navigate(`/warga/${warga.id}`)}
            >
              Kembali ke Profil
            </Button>
            <Button
              variant="primary"
              onClick={() => localDispatch({ type: 'SET_STEP', step: 2 })}
            >
              <span>Lanjut ke Pengukuran</span>
              <ArrowRight className="w-5 h-5 shrink-0" strokeWidth={2.25} aria-hidden="true" />
            </Button>
          </div>
        </Kartu>
      ) : null}

      {/* LANGKAH 2: INPUT PENGUKURAN DINAMIS */}
      {state.step === 2 ? (
        <Kartu className="p-6 flex flex-col gap-6">
          <div>
            <h2 className="text-h2 font-semibold text-ink">
              2. Input Pengukuran ({LABEL_KATEGORI[warga.kategori] || warga.kategori})
            </h2>
            <p className="text-caption text-ink-soft mt-1">
              Isi hasil pengukuran bulan {periodeLabel}. Rentang angka di bawah membantu mencegah salah ketik.
            </p>
          </div>

          <SelectTanggal
            id="periksa-tanggal"
            label="Tanggal Pemeriksaan"
            required
            max={todayInfo.todayIso}
            value={state.form.tanggal_periksa}
            onChange={(val) =>
              localDispatch({
                type: 'SET_FIELD',
                name: 'tanggal_periksa',
                value: val,
              })
            }
            error={state.fieldErrors.tanggal_periksa}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {fieldsKategori.map((fieldKey) => {
              const cfg = boundsKategori[fieldKey];
              return (
                <FieldAngka
                  key={fieldKey}
                  id={`periksa-${fieldKey}`}
                  label={cfg.label}
                  satuan={cfg.satuan}
                  step={cfg.step}
                  min={cfg.min}
                  max={cfg.max}
                  integerOnly={Boolean(cfg.integerOnly)}
                  quickSteps={cfg.quickSteps}
                  required
                  value={state.form[fieldKey]}
                  onChange={(val) =>
                    localDispatch({
                      type: 'SET_FIELD',
                      name: fieldKey,
                      value: val,
                    })
                  }
                  helperText={`Batas kewajaran input: ${cfg.min}–${cfg.max} ${cfg.satuan}`}
                  error={state.fieldErrors[fieldKey]}
                />
              );
            })}
          </div>

          {/* Field Imunisasi khusus Bayi/Balita */}
          {warga.kategori === 'bayi_balita' ? (
            <div className="rounded-md bg-[#FBF8F0] border border-cream-dark p-5 flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <span className="text-body font-semibold text-ink">
                  Status Suntik Imunisasi Bulan Ini{' '}
                  <span className="text-danger">*</span>
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { value: true, label: 'Ya, diberikan bulan ini' },
                    { value: false, label: 'Tidak diberikan bulan ini' },
                  ].map((opsi) => {
                    const aktif = state.form.imunisasi_diberikan === opsi.value;
                    return (
                      <button
                        key={String(opsi.value)}
                        type="button"
                        aria-pressed={aktif}
                        onClick={() =>
                          localDispatch({
                            type: 'SET_FIELD',
                            name: 'imunisasi_diberikan',
                            value: opsi.value,
                          })
                        }
                        className={[
                          'min-h-comfort px-4 py-3 rounded-md border-2 text-body font-semibold flex items-center justify-between transition-colors',
                          aktif
                            ? 'bg-primary-tint border-primary text-primary'
                            : 'bg-white border-cream-dark text-ink hover:bg-primary-tint/30',
                        ].join(' ')}
                      >
                        <span>{opsi.label}</span>
                        {aktif ? (
                          <Check className="w-5 h-5 text-primary" strokeWidth={2.5} aria-hidden="true" />
                        ) : null}
                      </button>
                    );
                  })}
                </div>

                {state.fieldErrors.imunisasi_diberikan ? (
                  <p role="alert" className="text-caption text-danger font-medium">
                    {state.fieldErrors.imunisasi_diberikan}
                  </p>
                ) : null}
              </div>

              {state.form.imunisasi_diberikan === true ? (
                <Input
                  id="periksa-jenis-imunisasi"
                  label="Jenis Imunisasi yang Diberikan"
                  maxLength={60}
                  value={state.form.jenis_imunisasi}
                  onChange={(e) =>
                    localDispatch({
                      type: 'SET_FIELD',
                      name: 'jenis_imunisasi',
                      value: e.target.value,
                    })
                  }
                  placeholder="Contoh: Campak / MR atau DPT Lanjutan"
                  helperText="Opsional. Maksimal 60 karakter."
                  error={state.fieldErrors.jenis_imunisasi}
                />
              ) : null}
            </div>
          ) : null}

          {/* Catatan Kader */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="periksa-catatan"
              className="text-body font-semibold text-ink"
            >
              Catatan Kader (Opsional)
            </label>
            <p className="text-caption text-ink-soft">
              Catat keluhan warga, keterangan tambahan pengukuran, atau tulis &ldquo;Perlu dicek ulang&rdquo; jika diperlukan.
            </p>
            <textarea
              id="periksa-catatan"
              rows={3}
              maxLength={500}
              value={state.form.catatan}
              onChange={(e) =>
                localDispatch({
                  type: 'SET_FIELD',
                  name: 'catatan',
                  value: e.target.value,
                })
              }
              placeholder="Contoh: Warga mengeluh pusing ringan sejak kemarin."
              className="rounded-md border-2 border-cream-dark bg-white px-4 py-3 text-body text-ink placeholder:text-ink-muted focus:border-primary focus:outline-none"
            />
            {state.fieldErrors.catatan ? (
              <p role="alert" className="text-caption text-danger font-medium">
                {state.fieldErrors.catatan}
              </p>
            ) : null}
          </div>

          {/* Peringatan Perubahan Besar dari Bulan Lalu */}
          {state.peringatanPerubahan.length > 0 ? (
            <div
              role="alert"
              className="rounded-md bg-warning-bg border-2 border-warning p-5 flex flex-col gap-3"
            >
              <div className="flex items-start gap-3">
                <AlertTriangle
                  className="w-6 h-6 text-warning shrink-0 mt-0.5"
                  strokeWidth={2.25}
                  aria-hidden="true"
                />
                <div className="flex-1">
                  <p className="text-body font-bold text-ink">
                    Perubahan Besar Terdeteksi dari Bulan Lalu
                  </p>
                  <ul className="list-disc pl-5 mt-1 space-y-1 text-caption text-ink">
                    {state.peringatanPerubahan.map((msg, idx) => (
                      <li key={idx}>{msg}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <label className="flex items-center gap-3 min-h-[48px] px-3 py-2 rounded-md bg-white border border-warning/50 cursor-pointer">
                <input
                  type="checkbox"
                  checked={state.peringatanDikonfirmasi}
                  onChange={(e) =>
                    localDispatch({
                      type: 'SET_WARNING_CONFIRMED',
                      confirmed: e.target.checked,
                    })
                  }
                  className="w-5 h-5 accent-primary"
                />
                <span className="text-body font-semibold text-ink">
                  Saya sudah memeriksa ulang dan memastikan angka di atas sudah benar.
                </span>
              </label>
            </div>
          ) : null}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-cream-dark">
            <Button
              variant="outline"
              onClick={() => localDispatch({ type: 'SET_STEP', step: 1 })}
            >
              Kembali
            </Button>
            <Button variant="primary" onClick={handleLanjutDariPengukuran}>
              <span>Lanjut ke Ringkasan</span>
              <ArrowRight className="w-5 h-5 shrink-0" strokeWidth={2.25} aria-hidden="true" />
            </Button>
          </div>
        </Kartu>
      ) : null}

      {/* LANGKAH 3: RINGKASAN & SIMPAN */}
      {state.step === 3 ? (
        <Kartu className="p-6 flex flex-col gap-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-h2 font-semibold text-ink">
                3. Ringkasan Hasil Pemeriksaan
              </h2>
              <p className="text-caption text-ink-soft mt-1">
                Periksa kembali seluruh angka sebelum disimpan ke Monthly Logbook {periodeLabel}.
              </p>
            </div>

            <Chip
              variant={
                state.peringatanPerubahan.length > 0 ||
                String(state.form.catatan || '')
                  .toLowerCase()
                  .includes('perlu dicek ulang')
                  ? 'perhatian'
                  : 'sukses'
              }
            >
              {state.peringatanPerubahan.length > 0 ||
              String(state.form.catatan || '')
                .toLowerCase()
                .includes('perlu dicek ulang')
                ? 'Perlu dicek ulang'
                : 'Terisi'}
            </Chip>
          </div>

          <div className="rounded-md bg-[#FBF8F0] border border-cream-dark p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <p className="text-caption text-ink-soft">Tanggal Pemeriksaan</p>
              <p className="text-body font-bold text-ink">
                {formatTanggalSingkat(state.form.tanggal_periksa)}
              </p>
            </div>

            {fieldsKategori.map((fieldKey) => {
              const cfg = boundsKategori[fieldKey];
              return (
                <div key={fieldKey}>
                  <p className="text-caption text-ink-soft">{cfg.label}</p>
                  <p className="text-h2 font-bold text-primary">
                    {formatAngkaId(
                      String(state.form[fieldKey]).replace(',', '.')
                    )}{' '}
                    <span className="text-caption font-semibold text-ink-soft">
                      {cfg.satuan}
                    </span>
                  </p>
                </div>
              );
            })}

            {warga.kategori === 'bayi_balita' ? (
              <div className="sm:col-span-2 lg:col-span-3">
                <p className="text-caption text-ink-soft">
                  Status Suntik Imunisasi Bulan Ini
                </p>
                <p className="text-body font-semibold text-ink">
                  {state.form.imunisasi_diberikan === true
                    ? `Ya, diberikan${
                        state.form.jenis_imunisasi.trim()
                          ? ` — ${state.form.jenis_imunisasi.trim()}`
                          : ''
                      }`
                    : 'Tidak diberikan bulan ini'}
                </p>
              </div>
            ) : null}

            {state.form.catatan.trim() ? (
              <div className="sm:col-span-2 lg:col-span-3">
                <p className="text-caption text-ink-soft">Catatan Kader</p>
                <p className="text-body text-ink">{state.form.catatan.trim()}</p>
              </div>
            ) : null}
          </div>

          {state.peringatanPerubahan.length > 0 ? (
            <div className="rounded-md bg-warning-bg border border-warning/40 p-4 flex items-start gap-3">
              <ClipboardCheck
                className="w-5 h-5 text-warning shrink-0 mt-0.5"
                strokeWidth={2.25}
                aria-hidden="true"
              />
              <div className="text-caption text-ink">
                <p className="font-semibold">
                  Peringatan perubahan besar sudah dikonfirmasi kader:
                </p>
                <ul className="list-disc pl-5 mt-1 space-y-1">
                  {state.peringatanPerubahan.map((msg, idx) => (
                    <li key={idx}>{msg}</li>
                  ))}
                </ul>
              </div>
            </div>
          ) : null}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-cream-dark">
            <Button
              variant="outline"
              disabled={sedangMenyimpan}
              onClick={() => localDispatch({ type: 'SET_STEP', step: 2 })}
            >
              Kembali
            </Button>
            <Button
              variant="primary"
              icon={Save}
              loading={sedangMenyimpan}
              onClick={() => setKonfirmasiBuka(true)}
            >
              Simpan Data
            </Button>
          </div>
        </Kartu>
      ) : null}

      {/* Dialog Konfirmasi Simpan */}
      <Dialog
        open={konfirmasiBuka}
        title={`Simpan data pemeriksaan ${warga.nama}?`}
        description={`Data akan dicatat untuk periode ${periodeLabel}. Pastikan seluruh angka pengukuran sudah benar.`}
        confirmLabel="Simpan"
        cancelLabel="Periksa Lagi"
        loading={sedangMenyimpan}
        onConfirm={handleKonfirmasiSimpan}
        onCancel={() => setKonfirmasiBuka(false)}
      />
    </div>
  );
}

export default PeriksaWargaPage;
