import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Contrast, LogOut, User } from 'lucide-react';
import logoSm from '../../assets/logo-sm.png';

const FONT_OPTIONS = [
  { label: 'A', value: '100%', title: 'Ukuran teks normal (100%)' },
  { label: 'A+', value: '112.5%', title: 'Ukuran teks besar (112,5%)' },
  { label: 'A++', value: '125%', title: 'Ukuran teks sangat besar (125%)' },
];

const STORAGE_FONT_KEY = 'carelog_font_size';
const STORAGE_CONTRAST_KEY = 'carelog_high_contrast';

/**
 * Header navigasi atas (sticky) sesuai frame Figma "Dashboard Operasional" & AGENTS.md bagian E.
 * Urutan tab tidak pernah berubah:
 * Dashboard Operasional (/), Pencarian & Registrasi (/warga), Pemeriksaan (/warga?mode=periksa), Logbook (/logbook).
 */
export function HeaderNav({ user, onLogout, loggingOut = false }) {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const modePeriksa = searchParams.get('mode') === 'periksa';

  const [fontScale, setFontScale] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_FONT_KEY) || '100%';
    } catch {
      return '100%';
    }
  });

  const [highContrast, setHighContrast] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_CONTRAST_KEY) === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.documentElement.style.fontSize = fontScale;
    try {
      localStorage.setItem(STORAGE_FONT_KEY, fontScale);
    } catch {
      // Abaikan jika penyimpanan lokal dibatasi browser
    }
  }, [fontScale]);

  useEffect(() => {
    if (highContrast) {
      document.documentElement.classList.add('high-contrast');
    } else {
      document.documentElement.classList.remove('high-contrast');
    }
    try {
      localStorage.setItem(STORAGE_CONTRAST_KEY, String(highContrast));
    } catch {
      // Abaikan jika penyimpanan lokal dibatasi browser
    }
  }, [highContrast]);

  const isDashboard = location.pathname === '/';
  const isPeriksa =
    modePeriksa || /^\/warga\/\d+\/periksa$/.test(location.pathname);
  const isWarga =
    !isPeriksa &&
    (location.pathname === '/warga' ||
      location.pathname === '/warga/baru' ||
      /^\/warga\/\d+$/.test(location.pathname));
  const isLogbook = location.pathname.startsWith('/logbook');

  const tabClass = (active) =>
    [
      'inline-flex items-center justify-center text-center min-h-[48px] px-3.5 py-2 rounded-md text-caption font-semibold leading-tight transition-colors duration-150',
      active
        ? 'bg-primary text-white shadow-card'
        : 'text-ink hover:bg-primary-tint/60',
    ].join(' ');

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-cream-dark min-h-[64px]">
      <div className="max-w-[1280px] mx-auto px-6 py-2 flex flex-wrap items-center justify-between gap-3">
        {/* Kiri: Logo + Tab Navigasi */}
        <div className="flex items-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 min-h-[48px] pr-2 rounded-md shrink-0"
          >
            <img
              src={logoSm}
              alt="Logo CareLog"
              className="w-9 h-9 rounded-full object-contain shrink-0"
            />
            <span className="text-h3 font-bold text-primary">CareLog</span>
          </Link>

          <nav aria-label="Navigasi utama" className="flex items-center gap-1.5">
            <Link
              to="/"
              aria-current={isDashboard ? 'page' : undefined}
              className={tabClass(isDashboard)}
            >
              Dashboard Operasional
            </Link>

            <Link
              to="/warga"
              aria-current={isWarga ? 'page' : undefined}
              className={tabClass(isWarga)}
            >
              Pencarian &amp; Registrasi
            </Link>

            <Link
              to="/warga?mode=periksa"
              aria-current={isPeriksa ? 'page' : undefined}
              className={tabClass(isPeriksa)}
            >
              Pemeriksaan
            </Link>

            <Link
              to="/logbook"
              aria-current={isLogbook ? 'page' : undefined}
              className={tabClass(isLogbook)}
            >
              Logbook
            </Link>
          </nav>
        </div>

        {/* Kanan: Pengaturan Teks & Kontras, Kartu Nama Kader, Tombol Keluar */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="inline-flex items-center gap-1 border border-cream-dark rounded-md px-2.5 py-1 min-h-[48px] bg-white">
            <span className="text-caption text-ink-soft mr-1">Ukuran:</span>
            {FONT_OPTIONS.map((opt) => {
              const active = fontScale === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  title={opt.title}
                  aria-pressed={active}
                  onClick={() => setFontScale(opt.value)}
                  className={[
                    'min-h-[36px] px-2 rounded-sm text-caption font-semibold transition-colors',
                    active
                      ? 'bg-primary text-white'
                      : 'text-ink hover:bg-primary-tint',
                  ].join(' ')}
                >
                  {opt.label}
                </button>
              );
            })}

            <span className="w-px h-6 bg-cream-dark mx-1" aria-hidden="true" />

            <button
              type="button"
              aria-pressed={highContrast}
              onClick={() => setHighContrast((prev) => !prev)}
              className={[
                'inline-flex items-center gap-1.5 min-h-[36px] px-2.5 rounded-sm text-caption font-semibold transition-colors',
                highContrast
                  ? 'bg-primary text-white'
                  : 'text-ink hover:bg-primary-tint',
              ].join(' ')}
            >
              <Contrast className="w-4 h-4 shrink-0" strokeWidth={2.25} aria-hidden="true" />
              <span>Kontras</span>
            </button>
          </div>

          <Link
            to="/akun"
            className="inline-flex items-center gap-2 border border-cream-dark rounded-md px-3.5 min-h-[48px] bg-white hover:bg-primary-tint/40 text-caption font-semibold text-ink transition-colors"
          >
            <span className="w-7 h-7 rounded-full bg-primary-tint text-primary flex items-center justify-center shrink-0">
              <User className="w-4 h-4" strokeWidth={2.25} aria-hidden="true" />
            </span>
            <span className="max-w-[130px] truncate">{user?.nama || 'Kader'}</span>
          </Link>

          <button
            type="button"
            disabled={loggingOut}
            onClick={onLogout}
            className="inline-flex items-center gap-2 border-2 border-danger text-danger bg-white hover:bg-danger hover:text-white rounded-md px-3.5 min-h-[48px] text-caption font-semibold transition-colors disabled:opacity-60"
          >
            <LogOut className="w-4 h-4 shrink-0" strokeWidth={2.25} aria-hidden="true" />
            <span>{loggingOut ? 'Keluar…' : 'Keluar'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}

export default HeaderNav;
