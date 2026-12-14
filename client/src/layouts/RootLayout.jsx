
import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { HeaderNav } from '../components/layout/HeaderNav';
import { Dialog } from '../components/ui';

const demoUser = {
  nama: 'Lilis Suryani',
};

export function RootLayout() {
  const [panduanOpen, setPanduanOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-cream text-ink">
      <HeaderNav
        user={demoUser}
        onLogout={() => setPanduanOpen(true)}
        loggingOut={false}
      />

      <main className="w-full max-w-[1200px] mx-auto px-8 py-8 flex-1">
        <Outlet />
      </main>

      <footer className="bg-white border-t border-cream-dark px-8 py-4 text-caption text-ink-soft">
        <div className="max-w-[1200px] mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-bold text-primary">CareLog Posyandu</span>
            <span aria-hidden="true">•</span>
            <span>
              Sistem Pencatatan Pemeriksaan Kesehatan Warga — Posyandu RW 03 Kelurahan Made, Surabaya
            </span>
          </div>

          <button
            type="button"
            onClick={() => setPanduanOpen(true)}
            className="text-primary font-semibold underline hover:text-primary-dark min-h-[48px] px-2 inline-flex items-center"
          >
            Panduan Bantuan Kader
          </button>
        </div>
      </footer>

      <Dialog
        open={panduanOpen}
        title="Mode Demo CareLog"
        description="Kamu sedang menggunakan Dashboard Kader dalam Mode Demo tanpa Login."
        confirmLabel="Mengerti"
        onConfirm={() => setPanduanOpen(false)}
        onCancel={() => setPanduanOpen(false)}
      />
    </div>
  );
}

export default RootLayout;
