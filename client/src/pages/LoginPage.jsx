import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { ShieldCheck, User } from 'lucide-react';
import logoBig from '../assets/logo-big.png';
import logoSm from '../assets/logo-sm.png';
import { Button, Input, Kartu, PesanError } from '../components/ui';
import { clearAuthError, getCurrentUser, loginUser } from '../features/auth/authSlice';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Halaman Login Kader berbasis email sesuai Design CareLog (1280 px) dan Figma.
 */
export function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, initialized, status, error } = useSelector((state) => state.auth);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});

  const emailRef = useRef(null);

  useEffect(() => {
    if (!initialized) {
      dispatch(getCurrentUser());
    }
  }, [dispatch, initialized]);

  useEffect(() => {
    emailRef.current?.focus();
    return () => {
      dispatch(clearAuthError());
    };
  }, [dispatch]);

  if (initialized && user) {
    return <Navigate to="/" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch(clearAuthError());

    const emailNormalized = email.trim().toLowerCase();
    const nextErrors = {};
    if (!emailNormalized) {
      nextErrors.email = 'Alamat email wajib diisi.';
    } else if (!EMAIL_REGEX.test(emailNormalized)) {
      nextErrors.email = 'Format email belum valid. Contoh: nama@posyandu.id.';
    }

    if (!password) {
      nextErrors.password = 'Kata sandi wajib diisi.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      if (nextErrors.email) emailRef.current?.focus();
      return;
    }

    setFieldErrors({});
    try {
      await dispatch(
        loginUser({ email: emailNormalized, password })
      ).unwrap();
      navigate('/', { replace: true });
    } catch {
      // Pesan kesalahan ditangani oleh state auth.error dan ditampilkan lewat PesanError
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-cream text-ink">
      {/* App Bar Biru sesuai Figma */}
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
          <User className="w-5 h-5 text-white" strokeWidth={2.25} aria-hidden="true" />
          <span className="text-caption font-semibold text-white">Portal Kader</span>
        </div>
      </header>

      {/* Konten Utama 2 Kolom sesuai Figma */}
      <main className="flex-1 flex items-center justify-center px-8 py-10">
        <div className="max-w-[1120px] w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Kolom Kiri: Ilustrasi & Wordmark CareLog */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center text-center">
            <img
              src={logoBig}
              alt="CareLog — Sistem Informasi Posyandu Terpadu"
              className="w-[340px] max-w-full h-auto"
            />
          </div>

          {/* Kolom Kanan: Kartu Putih Form Login */}
          <div className="lg:col-span-7">
            <Kartu className="p-8 sm:p-10 flex flex-col gap-6">
              <div>
                <h1 className="text-h1 font-bold text-primary">Masuk Akun Kader</h1>
                <p className="text-body text-ink-soft mt-2">
                  Masuk dengan email terdaftar untuk mengelola data profil warga dan pencatatan pemeriksaan bulanan Posyandu.
                </p>
              </div>

              {error?.message ? (
                <PesanError
                  title="Gagal Masuk"
                  message={error.message}
                  errors={error.errors}
                />
              ) : null}

              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                <Input
                  ref={emailRef}
                  id="login-email"
                  name="email"
                  type="email"
                  label="Email"
                  helperText="Masukkan alamat email akun kader yang terdaftar."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  error={fieldErrors.email || error?.errors?.email}
                  autoComplete="email"
                  required
                />

                <Input
                  id="login-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  label="Kata Sandi"
                  helperText="Masukkan kata sandi akun kader Posyandu Anda."
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  error={fieldErrors.password || error?.errors?.password}
                  autoComplete="current-password"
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

                <p className="text-caption text-ink-soft">
                  Lupa kata sandi? Hubungi koordinator posyandu.
                </p>

                <Button
                  type="submit"
                  variant="primary"
                  fullWidth
                  loading={status === 'loading'}
                >
                  {status === 'loading' ? 'Sedang Masuk…' : 'Masuk'}
                </Button>
              </form>

              <div className="pt-4 border-t border-cream-dark flex flex-wrap items-center justify-between gap-3">
                <p className="text-body text-ink-soft">Belum memiliki akun kader?</p>
                <Link
                  to="/register"
                  className="inline-flex items-center justify-center min-h-tap px-4 rounded-md border-2 border-primary text-primary font-semibold hover:bg-primary-tint/50 transition-colors"
                >
                  Daftar Akun Kader
                </Link>
              </div>
            </Kartu>
          </div>
        </div>
      </main>

      {/* Footer tipis sesuai Figma */}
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

export default LoginPage;
