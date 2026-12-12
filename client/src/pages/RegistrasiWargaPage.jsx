import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Baby,
  Check,
  Info,
  Save,
  User,
  Users,
} from 'lucide-react';
import {
  Button,
  Chip,
  Dialog,
  Input,
  Kartu,
  PesanError,
  SelectTanggal,
  Stepper,
} from '../components/ui';
import {
  clearWargaMutationError,
  createWarga,
} from '../features/warga/wargaSlice';
import { useDebounce } from '../hooks/useDebounce';
import api from '../services/api';
import { formatUmurRingkas } from '../utils/formatAngka';
import { formatTanggalSingkat } from '../utils/formatTanggal';
import {
  DAFTAR_KATEGORI,
  LABEL_KATEGORI,
  hitungUmur,
  saranKategoriDariUmur,
} from '../utils/umur';

const LANGKAH_REGISTRASI = ['Identitas', 'Alamat', 'Ringkasan'];

const IKON_KATEGORI = {
  bayi_balita: Baby,
  remaja: User,
  usia_produktif: Users,
  lansia: User,
};

function getTodayIso() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function validasiIdentitas(form, duplikatNik, todayIso) {
  const errors = {};
  const nik = form.nik.trim();

  if (!nik) {
    errors.nik = 'NIK wajib diisi dengan 16 angka sesuai KK atau KTP.';
  } else if (!/^\d{16}$/.test(nik)) {
    errors.nik = `NIK harus 16 angka. Anda baru mengisi ${nik.length} angka.`;
  } else if (duplikatNik) {
    errors.nik = `NIK ini sudah terdaftar atas nama ${duplikatNik.nama}.`;
  }

  const nama = form.nama.trim();
  if (!nama) {
    errors.nama = 'Nama lengkap wajib diisi sesuai KK atau KTP.';
  } else if (nama.length > 100) {
    errors.nama = 'Nama lengkap maksimal 100 karakter.';
  }

  if (!['L', 'P'].includes(form.jenis_kelamin)) {
    errors.jenis_kelamin = 'Pilih jenis kelamin warga (Laki-laki atau Perempuan).';
  }

  if (!form.tanggal_lahir) {
    errors.tanggal_lahir = 'Tanggal lahir wajib diisi menggunakan pemilih tanggal.';
  } else if (form.tanggal_lahir > todayIso) {
    errors.tanggal_lahir =
      'Tanggal lahir tidak boleh di masa depan. Pilih tanggal hari ini atau sebelumnya.';
  } else if (hitungUmur(form.tanggal_lahir).tahun === null) {
    errors.tanggal_lahir = 'Format tanggal lahir tidak valid. Silakan pilih ulang tanggal.';
  }

  if (!form.kategori) {
    errors.kategori = 'Pilih salah satu kategori warga untuk melanjutkan.';
  }

  if (form.kategori === 'bayi_balita' && form.nama_wali.trim().length > 100) {
    errors.nama_wali = 'Nama orang tua/wali maksimal 100 karakter.';
  }

  return errors;
}

function validasiAlamat(form) {
  const errors = {};

  if (form.alamat.trim().length > 255) {
    errors.alamat = 'Alamat domisili maksimal 255 karakter.';
  }

  if (form.rt.trim() !== '') {
    const rtNum = Number(form.rt.trim());
    if (!Number.isInteger(rtNum) || rtNum < 1 || rtNum > 99) {
      errors.rt = 'RT harus berupa angka bulat antara 1 sampai 99.';
    }
  }

  if (form.rw.trim() !== '') {
    const rwNum = Number(form.rw.trim());
    if (!Number.isInteger(rwNum) || rwNum < 1 || rwNum > 99) {
      errors.rw = 'RW harus berupa angka bulat antara 1 sampai 99.';
    }
  }

  return errors;
}

export function RegistrasiWargaPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { mutationStatus } = useSelector((state) => state.warga);

  const [todayIso] = useState(() => getTodayIso());
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    nik: '',
    nama: '',
    jenis_kelamin: '',
    tanggal_lahir: '',
    kategori: '',
    nama_wali: '',
    alamat: '',
    rt: '',
    rw: '',
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [konfirmasiBuka, setKonfirmasiBuka] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  // State cek duplikasi NIK (menggunakan GET /warga?q=<nik> dengan debounce 300 ms)
  const debouncedNik = useDebounce(form.nik.trim(), 300);
  const [cekNikState, setCekNikState] = useState({
    status: 'idle', // idle | checking | available | duplicate | error
    existingWarga: null,
  });

  useEffect(() => {
    dispatch(clearWargaMutationError());
  }, [dispatch]);

  useEffect(() => {
    const nik = debouncedNik;
    if (!/^\d{16}$/.test(nik)) {
      return undefined;
    }

    let ignore = false;

    api
      .get('/warga', { params: { q: nik, limit: 10 } })
      .then((res) => {
        if (ignore) return;
        const list = res.data?.data || [];
        const match = list.find((item) => item.nik === nik);
        if (match) {
          setCekNikState({
            status: 'duplicate',
            existingWarga: { id: match.id, nama: match.nama, nik: match.nik },
          });
        } else {
          setCekNikState({ status: 'available', existingWarga: null });
        }
      })
      .catch(() => {
        if (ignore) return;
        setCekNikState({ status: 'error', existingWarga: null });
      });

    return () => {
      ignore = true;
    };
  }, [debouncedNik]);

  const nikSiapDicek = /^\d{16}$/.test(form.nik.trim());
  const duplikatNik =
    nikSiapDicek && cekNikState.status === 'duplicate' && cekNikState.existingWarga?.nik === form.nik.trim()
      ? cekNikState.existingWarga
      : null;

  const umurInfo =
    form.tanggal_lahir && form.tanggal_lahir <= todayIso
      ? hitungUmur(form.tanggal_lahir)
      : null;
  const saranKategori =
    form.tanggal_lahir && form.tanggal_lahir <= todayIso
      ? saranKategoriDariUmur(form.tanggal_lahir)
      : null;

  const updateField = (name, value) => {
    setForm((prev) => ({ ...prev, [name]: value }));
    setFieldErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
    if (submitError) setSubmitError(null);
  };

  const handleNikChange = (e) => {
    const onlyDigits = e.target.value.replace(/\D/g, '').slice(0, 16);
    if (onlyDigits.length === 16) {
      setCekNikState({ status: 'checking', existingWarga: null });
    } else {
      setCekNikState({ status: 'idle', existingWarga: null });
    }
    updateField('nik', onlyDigits);
  };

  const handleTanggalLahirChange = (nilaiTanggal) => {
    const saranBaru =
      nilaiTanggal && nilaiTanggal <= todayIso
        ? saranKategoriDariUmur(nilaiTanggal)
        : null;

    setForm((prev) => ({
      ...prev,
      tanggal_lahir: nilaiTanggal,
      kategori: saranBaru || '',
      nama_wali: saranBaru === 'bayi_balita' ? prev.nama_wali : '',
    }));

    setFieldErrors((prev) => {
      const next = { ...prev };
      delete next.tanggal_lahir;
      delete next.kategori;
      return next;
    });
    if (submitError) setSubmitError(null);
  };

  const handlePilihKategori = (kat) => {
    setForm((prev) => ({
      ...prev,
      kategori: kat,
      nama_wali: kat === 'bayi_balita' ? prev.nama_wali : '',
    }));
    setFieldErrors((prev) => {
      const next = { ...prev };
      delete next.kategori;
      return next;
    });
  };

  const handleLanjutStep1 = () => {
    const errors = validasiIdentitas(form, duplikatNik, todayIso);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }
    setFieldErrors({});
    setStep(2);
  };

  const handleLanjutStep2 = () => {
    const errors = validasiAlamat(form);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }
    setFieldErrors({});
    setStep(3);
  };

  const handleBukaKonfirmasi = () => {
    const err1 = validasiIdentitas(form, duplikatNik, todayIso);
    const err2 = validasiAlamat(form);
    if (Object.keys(err1).length > 0) {
      setFieldErrors(err1);
      setStep(1);
      return;
    }
    if (Object.keys(err2).length > 0) {
      setFieldErrors(err2);
      setStep(2);
      return;
    }
    setKonfirmasiBuka(true);
  };

  const handleKonfirmasiSimpan = async () => {
    const payload = {
      nik: form.nik.trim(),
      nama: form.nama.trim(),
      jenis_kelamin: form.jenis_kelamin,
      tanggal_lahir: form.tanggal_lahir,
      kategori: form.kategori,
      nama_wali:
        form.kategori === 'bayi_balita' && form.nama_wali.trim()
          ? form.nama_wali.trim()
          : null,
      alamat: form.alamat.trim() || null,
      rt: form.rt.trim() ? Number(form.rt.trim()) : null,
      rw: form.rw.trim() ? Number(form.rw.trim()) : null,
    };

    try {
      const wargaBaru = await dispatch(createWarga(payload)).unwrap();
      setKonfirmasiBuka(false);
      navigate(`/warga/${wargaBaru.id}`, {
        replace: true,
        state: {
          toastSuccess: `Data warga ${wargaBaru.nama} berhasil disimpan.`,
        },
      });
    } catch (err) {
      setKonfirmasiBuka(false);
      setSubmitError(err);
      if (err?.errors && typeof err.errors === 'object') {
        setFieldErrors(err.errors);
      }
      if (err?.existingWarga) {
        setCekNikState({
          status: 'duplicate',
          existingWarga: {
            ...err.existingWarga,
            nik: form.nik.trim(),
          },
        });
        setStep(1);
      }
    }
  };

  const sedangMenyimpan = mutationStatus === 'loading';
  const duplikatDariSubmit = submitError?.existingWarga || duplikatNik;

  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto">
      {/* Tautan Kembali */}
      <div>
        <Link
          to="/warga"
          className="inline-flex items-center gap-2 min-h-[48px] px-3 rounded-md text-body font-semibold text-primary hover:bg-primary-tint/60 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 shrink-0" strokeWidth={2.25} aria-hidden="true" />
          <span>Kembali ke Pencarian</span>
        </Link>
      </div>

      {/* Header & Stepper */}
      <Kartu className="p-6 flex flex-col gap-5">
        <div>
          <h1 className="text-h1 font-bold text-primary">Daftarkan Warga Baru</h1>
          <p className="text-body text-ink-soft mt-1">
            Identitas warga cukup dicatat satu kali untuk digunakan pada pemeriksaan setiap bulan.
          </p>
        </div>

        <Stepper steps={LANGKAH_REGISTRASI} currentStep={step} />
      </Kartu>

      {/* Peringatan Duplikasi NIK (409 atau cek langsung) */}
      {duplikatDariSubmit ? (
        <div
          role="alert"
          className="bg-warning-bg border-2 border-warning rounded-lg p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
        >
          <div className="flex items-start gap-3">
            <AlertTriangle
              className="w-6 h-6 text-warning shrink-0 mt-0.5"
              strokeWidth={2.25}
              aria-hidden="true"
            />
            <div>
              <p className="text-body font-bold text-ink">
                NIK ini sudah terdaftar atas nama {duplikatDariSubmit.nama}. Buka profilnya?
              </p>
              <p className="text-caption text-ink-soft mt-0.5">
                Satu warga cukup memiliki satu profil agar riwayat pemeriksaan bulanannya tersambung.
              </p>
            </div>
          </div>

          <Button
            variant="outline"
            onClick={() => navigate(`/warga/${duplikatDariSubmit.id}`)}
            className="shrink-0"
          >
            Buka Profil {duplikatDariSubmit.nama}
          </Button>
        </div>
      ) : null}

      {/* Pesan Error Submit Lainnya */}
      {submitError && !submitError.existingWarga ? (
        <PesanError
          title="Gagal Menyimpan Data Warga"
          message={submitError.message || 'Periksa kembali isian formulir Anda.'}
          errors={submitError.errors}
        />
      ) : null}

      {/* LANGKAH 1: IDENTITAS */}
      {step === 1 ? (
        <Kartu className="p-6 flex flex-col gap-6">
          <div>
            <h2 className="text-h2 font-semibold text-ink">1. Identitas &amp; Kategori Warga</h2>
            <p className="text-caption text-ink-soft mt-1">
              Kolom bertanda bintang (<span className="text-danger font-bold">*</span>) wajib diisi.
            </p>
          </div>

          {/* NIK */}
          <div className="flex flex-col gap-2">
            <Input
              id="reg-nik"
              label="Nomor Induk Kependudukan (NIK)"
              required
              inputMode="numeric"
              maxLength={16}
              value={form.nik}
              onChange={handleNikChange}
              placeholder="Contoh: 3578012345670001"
              helperText={`Masukkan 16 angka sesuai KK/KTP (${form.nik.length}/16 angka).`}
              error={fieldErrors.nik}
            />

            {nikSiapDicek && cekNikState.status === 'checking' ? (
              <p className="text-caption font-medium text-primary">
                Memeriksa ketersediaan NIK…
              </p>
            ) : null}

            {nikSiapDicek && cekNikState.status === 'available' ? (
              <div>
                <Chip variant="sukses">NIK belum terdaftar dan siap digunakan</Chip>
              </div>
            ) : null}

            {nikSiapDicek && cekNikState.status === 'error' ? (
              <p className="text-caption text-ink-soft">
                Pengecekan otomatis sedang terkendala; ketersediaan NIK tetap akan diperiksa saat data disimpan.
              </p>
            ) : null}
          </div>

          {/* Nama Lengkap */}
          <Input
            id="reg-nama"
            label="Nama Lengkap"
            required
            maxLength={100}
            value={form.nama}
            onChange={(e) => updateField('nama', e.target.value)}
            placeholder="Ketik nama lengkap sesuai KK atau KTP"
            error={fieldErrors.nama}
          />

          {/* Jenis Kelamin */}
          <div className="flex flex-col gap-2">
            <span className="text-body font-semibold text-ink">
              Jenis Kelamin <span className="text-danger">*</span>
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { value: 'L', label: 'Laki-laki' },
                { value: 'P', label: 'Perempuan' },
              ].map((opsi) => {
                const aktif = form.jenis_kelamin === opsi.value;
                return (
                  <button
                    key={opsi.value}
                    type="button"
                    aria-pressed={aktif}
                    onClick={() => updateField('jenis_kelamin', opsi.value)}
                    className={[
                      'min-h-comfort px-5 py-3 rounded-md border-2 text-body font-semibold flex items-center justify-between transition-colors',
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
            {fieldErrors.jenis_kelamin ? (
              <p role="alert" className="text-caption text-danger font-medium">
                {fieldErrors.jenis_kelamin}
              </p>
            ) : null}
          </div>

          {/* Tanggal Lahir + Info Umur Otomatis */}
          <div className="flex flex-col gap-3">
            <SelectTanggal
              id="reg-tanggal-lahir"
              label="Tanggal Lahir"
              required
              max={todayIso}
              value={form.tanggal_lahir}
              onChange={handleTanggalLahirChange}
              helperText="Pilih tanggal lahir dari kalender. Umur dan saran kategori dihitung otomatis."
              error={fieldErrors.tanggal_lahir}
            />

            {umurInfo && umurInfo.tahun !== null ? (
              <div className="rounded-md bg-primary-tint/60 border border-primary/20 p-4 flex items-start gap-3">
                <Info className="w-5 h-5 text-primary shrink-0 mt-0.5" strokeWidth={2.25} aria-hidden="true" />
                <div className="text-caption text-ink">
                  <p>
                    Umur terhitung:{' '}
                    <strong>
                      {umurInfo.label} (
                      {formatUmurRingkas(umurInfo, form.kategori || saranKategori)})
                    </strong>
                    .
                  </p>
                  {saranKategori ? (
                    <p className="text-ink-soft mt-0.5">
                      Kategori disarankan otomatis: <strong>{LABEL_KATEGORI[saranKategori]}</strong>. Anda tetap dapat menggantinya di bawah ini.
                    </p>
                  ) : (
                    <p className="text-warning font-semibold mt-0.5">
                      Umur 5 sampai 9 tahun tidak memiliki saran kategori otomatis. Silakan pilih kategori secara manual di bawah ini.
                    </p>
                  )}
                </div>
              </div>
            ) : null}
          </div>

          {/* Pilihan 4 Kategori Kartu Besar */}
          <div className="flex flex-col gap-2.5">
            <span className="text-body font-semibold text-ink">
              Kategori Warga <span className="text-danger">*</span>
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {DAFTAR_KATEGORI.map((kat) => {
                const Ikon = IKON_KATEGORI[kat.value] || User;
                const aktif = form.kategori === kat.value;
                const disarankan = saranKategori === kat.value;

                return (
                  <button
                    key={kat.value}
                    type="button"
                    aria-pressed={aktif}
                    onClick={() => handlePilihKategori(kat.value)}
                    className={[
                      'rounded-lg border-2 p-4 text-left flex items-start gap-3.5 transition-colors min-h-[96px]',
                      aktif
                        ? 'bg-primary-tint border-primary shadow-card'
                        : 'bg-white border-cream-dark hover:bg-primary-tint/30',
                    ].join(' ')}
                  >
                    <div
                      className={[
                        'w-12 h-12 rounded-md flex items-center justify-center shrink-0',
                        aktif ? 'bg-primary text-white' : 'bg-primary-tint text-primary',
                      ].join(' ')}
                    >
                      <Ikon className="w-6 h-6" strokeWidth={2.25} aria-hidden="true" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-body font-bold text-ink">{kat.label}</span>
                        {disarankan ? (
                          <span className="px-2 py-0.5 rounded-sm bg-white border border-primary/30 text-caption font-semibold text-primary">
                            Disarankan
                          </span>
                        ) : null}
                      </div>
                      <p className="text-caption text-ink-soft mt-0.5">{kat.deskripsi}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            {fieldErrors.kategori ? (
              <p role="alert" className="text-caption text-danger font-medium">
                {fieldErrors.kategori}
              </p>
            ) : null}
          </div>

          {/* Nama Wali khusus Bayi/Balita */}
          {form.kategori === 'bayi_balita' ? (
            <Input
              id="reg-nama-wali"
              label="Nama Orang Tua / Wali"
              maxLength={100}
              value={form.nama_wali}
              onChange={(e) => updateField('nama_wali', e.target.value)}
              placeholder="Contoh: Ibu Siti Aminah"
              helperText="Nama ibu, ayah, atau pendamping anak untuk memudahkan identifikasi."
              error={fieldErrors.nama_wali}
            />
          ) : null}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-cream-dark">
            <Button variant="outline" onClick={() => navigate('/warga')}>
              Kembali
            </Button>
            <Button
              variant="primary"
              onClick={handleLanjutStep1}
              disabled={cekNikState.status === 'checking'}
            >
              <span>Lanjut</span>
              <ArrowRight className="w-5 h-5 shrink-0" strokeWidth={2.25} aria-hidden="true" />
            </Button>
          </div>
        </Kartu>
      ) : null}

      {/* LANGKAH 2: ALAMAT */}
      {step === 2 ? (
        <Kartu className="p-6 flex flex-col gap-6">
          <div>
            <h2 className="text-h2 font-semibold text-ink">2. Alamat &amp; Domisili RW 03</h2>
            <p className="text-caption text-ink-soft mt-1">
              Lengkapi alamat domisili warga agar mudah dicari dan dipantau per RT/RW.
            </p>
          </div>

          <Input
            id="reg-alamat"
            label="Alamat Domisili"
            maxLength={255}
            value={form.alamat}
            onChange={(e) => updateField('alamat', e.target.value)}
            placeholder="Contoh: Jl. Made Selatan No. 12"
            helperText="Opsional. Boleh diisi nama jalan, gang, atau nomor rumah."
            error={fieldErrors.alamat}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              id="reg-rt"
              label="RT"
              inputMode="numeric"
              maxLength={2}
              value={form.rt}
              onChange={(e) =>
                updateField('rt', e.target.value.replace(/\D/g, '').slice(0, 2))
              }
              placeholder="Contoh: 01"
              helperText="Angka 1 sampai 99"
              error={fieldErrors.rt}
            />

            <Input
              id="reg-rw"
              label="RW"
              inputMode="numeric"
              maxLength={2}
              value={form.rw}
              onChange={(e) =>
                updateField('rw', e.target.value.replace(/\D/g, '').slice(0, 2))
              }
              placeholder="Contoh: 03"
              helperText="Angka 1 sampai 99"
              error={fieldErrors.rw}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-cream-dark">
            <Button variant="outline" onClick={() => setStep(1)}>
              Kembali
            </Button>
            <Button variant="primary" onClick={handleLanjutStep2}>
              <span>Lanjut</span>
              <ArrowRight className="w-5 h-5 shrink-0" strokeWidth={2.25} aria-hidden="true" />
            </Button>
          </div>
        </Kartu>
      ) : null}

      {/* LANGKAH 3: RINGKASAN */}
      {step === 3 ? (
        <Kartu className="p-6 flex flex-col gap-6">
          <div>
            <h2 className="text-h2 font-semibold text-ink">3. Ringkasan Data Warga</h2>
            <p className="text-caption text-ink-soft mt-1">
              Periksa kembali data sebelum disimpan. Anda bisa kembali jika ada yang perlu diperbaiki.
            </p>
          </div>

          <div className="rounded-md bg-[#FBF8F0] border border-cream-dark p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <p className="text-caption text-ink-soft">NIK</p>
              <p className="text-body font-bold text-ink tracking-wide">{form.nik}</p>
            </div>
            <div>
              <p className="text-caption text-ink-soft">Nama Lengkap</p>
              <p className="text-body font-bold text-ink">{form.nama}</p>
            </div>
            <div>
              <p className="text-caption text-ink-soft">Jenis Kelamin</p>
              <p className="text-body font-semibold text-ink">
                {form.jenis_kelamin === 'L' ? 'Laki-laki' : 'Perempuan'}
              </p>
            </div>
            <div>
              <p className="text-caption text-ink-soft">Tanggal Lahir &amp; Umur</p>
              <p className="text-body font-semibold text-ink">
                {formatTanggalSingkat(form.tanggal_lahir)} ({umurInfo?.label || '-'})
              </p>
            </div>
            <div>
              <p className="text-caption text-ink-soft">Kategori Warga</p>
              <p className="text-body font-semibold text-primary">
                {LABEL_KATEGORI[form.kategori] || '-'}
              </p>
            </div>
            {form.kategori === 'bayi_balita' ? (
              <div>
                <p className="text-caption text-ink-soft">Nama Orang Tua / Wali</p>
                <p className="text-body font-semibold text-ink">
                  {form.nama_wali.trim() || '-'}
                </p>
              </div>
            ) : null}
            <div className="sm:col-span-2">
              <p className="text-caption text-ink-soft">Alamat &amp; RT/RW</p>
              <p className="text-body font-semibold text-ink">
                {form.alamat.trim() || '-'}
                {form.rt.trim() || form.rw.trim()
                  ? ` (${[
                      form.rt.trim() ? `RT ${form.rt.trim().padStart(2, '0')}` : '',
                      form.rw.trim() ? `RW ${form.rw.trim().padStart(2, '0')}` : '',
                    ]
                      .filter(Boolean)
                      .join(' / ')})`
                  : ''}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-cream-dark">
            <Button variant="outline" onClick={() => setStep(2)} disabled={sedangMenyimpan}>
              Kembali
            </Button>
            <Button
              variant="primary"
              icon={Save}
              loading={sedangMenyimpan}
              onClick={handleBukaKonfirmasi}
            >
              Simpan Data
            </Button>
          </div>
        </Kartu>
      ) : null}

      {/* Dialog Konfirmasi Simpan */}
      <Dialog
        open={konfirmasiBuka}
        title={`Simpan data warga ${form.nama.trim() || 'baru'}?`}
        description="Pastikan NIK 16 angka, tanggal lahir, dan kategori warga sudah benar sebelum disimpan."
        confirmLabel="Simpan"
        cancelLabel="Periksa Lagi"
        loading={sedangMenyimpan}
        onConfirm={handleKonfirmasiSimpan}
        onCancel={() => setKonfirmasiBuka(false)}
      />
    </div>
  );
}

export default RegistrasiWargaPage;
