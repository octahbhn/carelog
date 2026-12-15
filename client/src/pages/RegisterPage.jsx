import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { ShieldCheck, UserPlus } from 'lucide-react';
import logoBig from '../assets/logo-big.png';
import logoSm from '../assets/logo-sm.png';
import { Button, Input, Kartu, PesanError } from '../components/ui';
import { clearAuthError, getCurrentUser, registerUser } from '../features/auth/authSlice';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Halaman Registrasi Mandiri Akun Kader Posyandu.
 * Mengikuti layout desktop-first 1280 px dan Design System CareLog.
 */
export function RegisterPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, initialized, status, error } = useSelector((state) => state.auth);

  const [form, setForm] = useState({
    nama: '',
    email: '',
    posyandu: 'Posyandu RW 03 Kel. Made',
    kode_registrasi: '',
    password: '',
    konfirmasi_password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showKonfirmasi, setShowKonfirmasi] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});

  const namaRef = useRef(null);

  useEffect(() => {
    if (!initialized) {
      dispatch(getCurrentUser());
    }
  }, [dispatch, initialized]);

  useEffect(() => {
    namaRef.current?.focus();
    return () => {
      dispatch(clearAuthError());
    };
  }, [dispatch]);

  if (initialized && user) {
    return <Navigate to="/" replace />;
  }

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch(clearAuthError());

    const namaTrim = form.nama.trim();
    const emailNorm = form.email.trim().toLowerCase();
    const posyanduTrim = form.posyandu.trim();
    const kodeTrim = form.kode_registrasi.trim();

    const nextErrors = {};
    if (!namaTrim) {
      nextErrors.nama = 'Nama lengkap wajib diisi.';
    } else if (namaTrim.length > 80) {
      nextErrors.nama = 'Nama lengkap maksimal 80 karakter.';
    }

    if (!emailNorm) {
      nextErrors.email = 'Alamat email wajib diisi.';
    } else if (!EMAIL_REGEX.test(emailNorm)) {
      nextErrors.email = 'Format email tidak valid. Contoh: nama@posyandu.id.';
    }

    if (!posyanduTrim) {
      nextErrors.posyandu = 'Nama wilayah Posyandu wajib diisi.';
    } else if (posyanduTrim.length > 80) {
      nextErrors.posyandu = 'Nama wilayah Posyandu maksimal 80 karakter.';
    }

    if (!kodeTrim) {
      nextErrors.kode_registrasi = 'Kode registrasi Posyandu wajib diisi.';
    }

    if (!form.password) {
      nextErrors.password = 'Kata sandi wajib diisi.';
    } else if (form.password.length < 8) {
      nextErrors.password = 'Kata sandi minimal 8 karakter agar akun aman.';
    }

    if (!form.konfirmasi_password) {
      nextErrors.konfirmasi_password = 'Konfirmasi kata sandi wajib diisi.';
    } else if (form.password && form.konfirmasi_password !== form.password) {
      nextErrors.konfirmasi_password =
        'Konfirmasi kata sandi belum sama dengan kata sandi di atas.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      if (nextErrors.nama) namaRef.current?.focus();
      return;
    }

    setFieldErrors({});
    try {
      await dispatch(
        registerUser({
          nama: namaTrim,
          email: emailNorm,
          posyandu: posyanduTrim,
          kode_registrasi: kodeTrim,
          password: form.password,
          konfirmasi_password: form.konfirmasi_password,
        })
      ).unwrap();
      navigate('/', { replace: true });
    } catch {
      // Pesan kesalahan server ditampilkan lewat PesanError & field error terstruktur
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-cream text-ink">
      {/* App Bar Biru konsisten dengan LoginPage */}
      <header className="bg-primary text-white h-16 px-8 flex items-center justify-between shadow-card">
        <div className="flex items-center gap-3">
          <img
            src={logoSm}
            alt="Logo CareLog"
            className="w-10 h-10 rounded-full bg-white p-0.5 object-contain"
          />
          <div>
            <p className="text-h3 font-bold leading-none">CareLog</p>
            <p className="text-caption text-primary-tint leading-tight">
              Posyandu Digital RW 03
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 bg-primary-dark/60 px-3.5 py-1.5 rounded-full border border-white/20">
          <UserPlus className="w-5 h-5 text-white" strokeWidth={2.25} aria-hidden="true" />
          <span className="text-caption font-semibold text-white">Pendaftaran Kader</span>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-8 py-10">
        <div className="max-w-[1120px] w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Kolom Kiri: Ilustrasi & Informasi Singkat */}
          <div className="lg:col-span-5 flex flex-col items-center text-center gap-4 lg:sticky lg:top-8 pt-2">
            <img
              src={logoBig}
              alt="CareLog — Sistem Informasi Posyandu Terpadu"
              className="w-[300px] max-w-full h-auto"
            />
            <div className="bg-white border border-cream-dark rounded-lg shadow-card p-5 text-left w-full">
              <h2 className="text-h3 font-semibold text-primary">
                Pendaftaran Khusus Kader Posyandu
              </h2>
              <p className="text-caption text-ink-soft mt-1.5">
                Masukkan kode registrasi Posyandu dari koordinator RW 03 Kelurahan Made untuk membuat akun baru dengan peran <strong>Kader</strong>.
              </p>
            </div>
          </div>

          {/* Kolom Kanan: Kartu Putih Form Registrasi */}
          <div className="lg:col-span-7">
            <Kartu className="p-8 sm:p-10 flex flex-col gap-6">
              <div>
                <h1 className="text-h1 font-bold text-primary">Daftar Akun Kader</h1>
                <p className="text-body text-ink-soft mt-2">
                  Lengkapi data diri berikut untuk mulai mencatat pemeriksaan warga Posyandu.
                </p>
              </div>

              {error?.message ? (
                <PesanError
                  title="Gagal Mendaftar"
                  message={error.message}
                  errors={error.errors}
                />
              ) : null}

              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                <Input
                  ref={namaRef}
                  id="register-nama"
                  name="nama"
                  label="Nama Lengkap"
                  helperText="Contoh: Siti Aminah"
                  value={form.nama}
                  onChange={(e) => updateField('nama', e.target.value)}
                  error={fieldErrors.nama || error?.errors?.nama}
                  autoComplete="name"
                  required
                />

                <Input
                  id="register-email"
                  name="email"
                  type="email"
                  label="Email"
                  helperText="Gunakan email aktif Anda. Contoh: siti.aminah@posyandu.id"
                  value={form.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  error={fieldErrors.email || error?.errors?.email}
                  autoComplete="email"
                  required
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <Input
                    id="register-posyandu"
                    name="posyandu"
                    label="Wilayah Posyandu"
                    helperText="Nama Posyandu tempat bertugas."
                    value={form.posyandu}
                    onChange={(e) => updateField('posyandu', e.target.value)}
                    error={fieldErrors.posyandu || error?.errors?.posyandu}
                    required
                  />

                  <Input
                    id="register-kode"
                    name="kode_registrasi"
                    label="Kode Registrasi Posyandu"
                    helperText="Minta kode resmi dari koordinator Posyandu."
                    value={form.kode_registrasi}
                    onChange={(e) => updateField('kode_registrasi', e.target.value)}
                    error={fieldErrors.kode_registrasi || error?.errors?.kode_registrasi}
                    autoComplete="off"
                    required
                  />
                </div>

                <Input
                  id="register-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  label="Kata Sandi"
                  helperText="Minimal 8 karakter."
                  value={form.password}
                  onChange={(e) => updateField('password', e.target.value)}
                  error={fieldErrors.password || error?.errors?.password}
                  autoComplete="new-password"
                  required
                  rightAction={
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="min-h-tap px-3 rounded-sm text-caption font-semibold text-primary hover:bg-primary-tint transition-colors"
                    >
                      {showPassword ? 'Sembunyikan' : 'Tampilkan'}
                    </button>
                  }
                />

                <Input
                  id="register-konfirmasi-password"
                  name="konfirmasi_password"
                  type={showKonfirmasi ? 'text' : 'password'}
                  label="Konfirmasi Kata Sandi"
                  helperText="Ketik ulang kata sandi yang sama di atas."
                  value={form.konfirmasi_password}
                  onChange={(e) => updateField('konfirmasi_password', e.target.value)}
                  error={
                    fieldErrors.konfirmasi_password || error?.errors?.konfirmasi_password
                  }
                  autoComplete="new-password"
                  required
                  rightAction={
                    <button
                      type="button"
                      onClick={() => setShowKonfirmasi((prev) => !prev)}
                      className="min-h-tap px-3 rounded-sm text-caption font-semibold text-primary hover:bg-primary-tint transition-colors"
                    >
                      {showKonfirmasi ? 'Sembunyikan' : 'Tampilkan'}
                    </button>
                  }
                />

                <Button
                  type="submit"
                  variant="primary"
                  fullWidth
                  loading={status === 'loading'}
                >
                  {status === 'loading' ? 'Sedang Mendaftar…' : 'Daftar Akun Kader'}
                </Button>
              </form>

              <div className="pt-4 border-t border-cream-dark flex flex-wrap items-center justify-between gap-3">
                <p className="text-body text-ink-soft">Sudah memiliki akun kader?</p>
                <Link
                  to="/login"
                  className="inline-flex items-center justify-center min-h-tap px-4 rounded-md border-2 border-primary text-primary font-semibold hover:bg-primary-tint/50 transition-colors"
                >
                  Masuk ke Akun
                </Link>
              </div>
            </Kartu>
          </div>
        </div>
      </main>

      <footer className="bg-white/75 border-t border-cream-dark px-8 py-3.5 text-caption text-ink-soft">
        <div className="max-w-[1120px] mx-auto flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-primary shrink-0" strokeWidth={2.25} aria-hidden="true" />
            Posyandu RW 03 Kelurahan Made, Surabaya
          </span>
          <span>Sistem Pencatatan Pemeriksaan Kader</span>
        </div>
      </footer>
    </div>
  );
}

export default RegisterPage;
