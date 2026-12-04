import { NavLink } from 'react-router-dom';
import {
  BookOpen,
  ClipboardPlus,
  Home,
  LogOut,
  Search,
  User,
} from 'lucide-react';
import logoSm from '../../assets/logo-sm.png';

/**
 * Sidebar tetap 260 px (#16587B) sesuai AGENTS.md bagian E & DESIGN §5.2.
 * Urutan menu tidak pernah berubah: Beranda, Cari Warga, Catat Pemeriksaan, Logbook Bulanan, Akun (+ Keluar).
 */
export function SidebarKader({ user, onLogout, loggingOut = false }) {
  const navLinkClass = ({ isActive }) =>
    [
      'flex items-center gap-3 min-h-comfort px-4 py-3 rounded-md text-body transition-colors duration-150',
      isActive
        ? 'bg-white/15 text-white font-semibold border-l-4 border-secondary'
        : 'text-white/90 hover:bg-white/10 hover:text-white font-medium',
    ].join(' ');

  return (
    <aside
      aria-label="Navigasi utama kader"
      className="w-[260px] shrink-0 bg-primary text-white min-h-screen flex flex-col justify-between p-5 border-r border-primary-dark"
    >
      <div className="flex flex-col gap-6">
        {/* Identitas Aplikasi */}
        <div className="flex items-center gap-3 px-2 py-2 border-b border-white/15 pb-4">
          <img
            src={logoSm}
            alt="Logo CareLog"
            className="w-11 h-11 rounded-full bg-white p-0.5 object-contain shrink-0"
          />
          <div className="min-w-0">
            <p className="text-h3 font-bold leading-tight text-white">CareLog</p>
            <p className="text-caption text-primary-tint truncate">
              Posyandu RW 03
            </p>
          </div>
        </div>

        {/* Urutan menu tetap */}
        <nav className="flex flex-col gap-3">
          <NavLink to="/" end className={navLinkClass}>
            <Home className="w-6 h-6 shrink-0" strokeWidth={2.25} aria-hidden="true" />
            <span>Beranda</span>
          </NavLink>

          <NavLink to="/warga" end className={navLinkClass}>
            <Search className="w-6 h-6 shrink-0" strokeWidth={2.25} aria-hidden="true" />
            <span>Cari Warga</span>
          </NavLink>

          {/* Catat Pemeriksaan ditonjolkan sebagai aksi utama sidebar */}
          <NavLink
            to="/warga?aksi=periksa"
            className="flex items-center gap-3 min-h-comfort px-4 py-3 rounded-md text-body font-semibold bg-white text-primary hover:bg-primary-tint shadow-card transition-colors duration-150"
          >
            <ClipboardPlus className="w-6 h-6 shrink-0" strokeWidth={2.25} aria-hidden="true" />
            <span>Catat Pemeriksaan</span>
          </NavLink>

          <NavLink to="/logbook" className={navLinkClass}>
            <BookOpen className="w-6 h-6 shrink-0" strokeWidth={2.25} aria-hidden="true" />
            <span>Logbook Bulanan</span>
          </NavLink>

          <NavLink to="/akun" className={navLinkClass}>
            <User className="w-6 h-6 shrink-0" strokeWidth={2.25} aria-hidden="true" />
            <span>Akun</span>
          </NavLink>
        </nav>
      </div>

      {/* Info Kader Aktif & Tombol Keluar */}
      <div className="pt-4 border-t border-white/15 flex flex-col gap-3">
        {user ? (
          <div className="px-3 py-2.5 rounded-md bg-primary-dark/60">
            <p className="text-caption font-semibold text-white truncate">
              {user.nama}
            </p>
            <p className="text-caption text-primary-tint truncate">
              {user.posyandu}
            </p>
          </div>
        ) : null}

        <button
          type="button"
          disabled={loggingOut}
          onClick={onLogout}
          className="flex items-center justify-center gap-3 min-h-comfort px-4 py-3 rounded-md text-body font-semibold bg-white/10 text-white hover:bg-danger hover:text-white border border-white/25 transition-colors duration-150 disabled:opacity-60"
        >
          <LogOut className="w-6 h-6 shrink-0" strokeWidth={2.25} aria-hidden="true" />
          <span>{loggingOut ? 'Sedang Keluar…' : 'Keluar'}</span>
        </button>
      </div>
    </aside>
  );
}

export default SidebarKader;
