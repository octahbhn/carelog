import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ClipboardPlus, Search, Trash2, UserPlus } from 'lucide-react';
import logoSm from '../assets/logo-sm.png';
import {
  Button,
  Chip,
  Dialog,
  FieldAngka,
  Input,
  Kartu,
  KeadaanKosong,
  PesanError,
  SelectTanggal,
  Skeleton,
  SkeletonCard,
  Spinner,
  Stepper,
  Toast,
} from '../components/ui';

/**
 * Halaman uji internal sementara (/_komponen) untuk memverifikasi seluruh komponen UI dasar
 * terhadap DESIGN-CareLog.md dan referensi Figma. Dihapus pada Fase 6.
 */
export function KomponenPreviewPage() {
  const [nik, setNik] = useState('357803120523');
  const [sandi, setSandi] = useState('KaderMade2026!');
  const [showSandi, setShowSandi] = useState(false);
  const [berat, setBerat] = useState('9.4');
  const [tanggal, setTanggal] = useState('2026-12-04');
  const [step, setStep] = useState(2);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [toastOpen, setToastOpen] = useState(true);

  return (
    <div className="min-h-screen bg-cream text-ink">
      <header className="bg-primary text-white px-8 py-4 flex flex-wrap items-center justify-between gap-4 shadow-card">
        <div className="flex items-center gap-3">
          <img
            src={logoSm}
            alt="Logo CareLog"
            className="w-10 h-10 rounded-full bg-white p-0.5 object-contain"
          />
          <div>
            <h1 className="text-h2 font-bold leading-tight">
              Preview Komponen UI CareLog
            </h1>
            <p className="text-caption text-primary-tint">
              Halaman uji internal sementara (/_komponen) — Fase 2
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link to="/login">
            <Button variant="secondary" size="compact">
              Lihat Halaman Login
            </Button>
          </Link>
        </div>
      </header>

      <main className="max-w-[1200px] mx-auto p-8 flex flex-col gap-8">
        {/* 1. Button */}
        <Kartu className="flex flex-col gap-4">
          <h2 className="text-h2 font-semibold text-primary">1. Button (Varian & Ukuran)</h2>
          <div className="flex flex-wrap items-center gap-4">
            <Button variant="primary" icon={Check}>Simpan Data</Button>
            <Button variant="secondary" icon={Search}>Cari Warga</Button>
            <Button variant="outline">Periksa Lagi</Button>
            <Button variant="danger" icon={Trash2}>Hapus Data</Button>
            <Button variant="disabled" disabled>Nonaktif</Button>
            <Button variant="primary" loading>Memproses</Button>
            <Button variant="outline" size="compact">Tombol Tabel (48 px)</Button>
          </div>
        </Kartu>

        {/* 2. Input & SelectTanggal */}
        <Kartu className="flex flex-col gap-5">
          <h2 className="text-h2 font-semibold text-primary">2. Input & SelectTanggal</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="NIK Warga"
              helperText="Contoh: 3578xxxxxxxxxxxx, 16 angka"
              inputMode="numeric"
              value={nik}
              onChange={(e) => setNik(e.target.value)}
              error={
                nik.length !== 16
                  ? `NIK harus 16 angka. Anda baru mengisi ${nik.length} angka.`
                  : undefined
              }
              required
            />

            <Input
              label="Kata Sandi"
              type={showSandi ? 'text' : 'password'}
              helperText="Tombol teks Tampilkan/Sembunyikan sesuai DESIGN §6.13"
              value={sandi}
              onChange={(e) => setSandi(e.target.value)}
              rightAction={
                <button
                  type="button"
                  onClick={() => setShowSandi((v) => !v)}
                  className="min-h-tap px-3 rounded-sm text-caption font-semibold text-primary hover:bg-primary-tint"
                >
                  {showSandi ? 'Sembunyikan' : 'Tampilkan'}
                </button>
              }
            />

            <Input
              label="Tekanan Darah Sistolik"
              satuan="mmHg"
              inputMode="numeric"
              defaultValue="120"
              helperText="Satuan tetap di kanan field"
            />

            <SelectTanggal
              label="Tanggal Pemeriksaan"
              helperText="Date picker bawaan berukuran besar (56 px)"
              value={tanggal}
              onChange={setTanggal}
              required
            />
          </div>
        </Kartu>

        {/* 3. FieldAngka */}
        <Kartu className="flex flex-col gap-4">
          <h2 className="text-h2 font-semibold text-primary">
            3. FieldAngka (Sesuai Form Pemeriksaan Dinamis Figma)
          </h2>
          <div className="max-w-xl">
            <FieldAngka
              label="Berat Badan (BB)"
              satuan="kg"
              value={berat}
              onChange={setBerat}
              step={0.1}
              min={2}
              max={25}
              helperText="Rentang wajar Bayi/Balita: 2–25 kg"
              quickSteps={[-0.5, -0.1, 0.1, 0.5]}
              required
            />
          </div>
        </Kartu>

        {/* 4. Chip Status */}
        <Kartu className="flex flex-col gap-4">
          <h2 className="text-h2 font-semibold text-primary">
            4. Chip Status (Warna + Ikon + Teks)
          </h2>
          <div className="flex flex-wrap items-center gap-3">
            <Chip variant="sukses">Terisi</Chip>
            <Chip variant="perhatian">Perlu dicek ulang</Chip>
            <Chip variant="kosong">Belum diukur</Chip>
            <Chip variant="info">Informasi Posyandu</Chip>
            <Chip variant="bahaya">Data tidak valid</Chip>
          </div>
        </Kartu>

        {/* 5. Kartu */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Kartu>
            <h3 className="text-h3 font-semibold text-ink">Kartu Default</h3>
            <p className="text-body text-ink-soft mt-1">
              Putih, radius 16 px, border #E8DFC8, elevation level 1.
            </p>
          </Kartu>
          <Kartu variant="info">
            <h3 className="text-h3 font-semibold text-primary">Kartu Info Utama</h3>
            <p className="text-body text-ink mt-1">
              Latar #E3EEF5 untuk pengingat atau ringkasan penting.
            </p>
          </Kartu>
          <Kartu interactive onClick={() => setToastOpen(true)}>
            <h3 className="text-h3 font-semibold text-primary">Kartu Interaktif</h3>
            <p className="text-body text-ink-soft mt-1">
              Dapat ditekan seluruhnya (coba klik untuk memunculkan Toast).
            </p>
          </Kartu>
        </div>

        {/* 6. Stepper */}
        <Kartu className="flex flex-col gap-4">
          <h2 className="text-h2 font-semibold text-primary">
            6. Stepper (Sesuai Konfirmasi Data & Form Pemeriksaan Figma)
          </h2>
          <Stepper
            steps={[
              'Konfirmasi Identitas Warga',
              'Form Pengukuran Dinamis',
              'Tinjauan & Simpan Data',
            ]}
            currentStep={step}
          />
          <div className="flex flex-wrap gap-3 pt-2">
            <Button
              variant="outline"
              onClick={() => setStep((s) => Math.max(1, s - 1))}
              disabled={step === 1}
            >
              Kembali
            </Button>
            <Button
              variant="primary"
              onClick={() => setStep((s) => Math.min(3, s + 1))}
              disabled={step === 3}
            >
              Lanjut
            </Button>
          </div>
        </Kartu>

        {/* 7. Dialog, Toast & PesanError */}
        <Kartu className="flex flex-col gap-5">
          <h2 className="text-h2 font-semibold text-primary">
            7. Dialog Konfirmasi, Toast Sukses, & PesanError
          </h2>
          <div className="flex flex-wrap gap-4">
            <Button variant="primary" icon={ClipboardPlus} onClick={() => setDialogOpen(true)}>
              Buka Dialog Konfirmasi
            </Button>
            <Button variant="secondary" onClick={() => setToastOpen(true)}>
              Tampilkan Pesan Sukses (≥ 6 detik)
            </Button>
          </div>

          {toastOpen ? (
            <Toast
              open={toastOpen}
              title="Data Berhasil Disimpan!"
              message="Data pemeriksaan warga telah tersimpan ke Monthly Logbook."
              onClose={() => setToastOpen(false)}
            />
          ) : null}

          <PesanError
            title="Gagal Menyimpan Data"
            message="Beberapa isian belum memenuhi batas kewajaran:"
            errors={{
              bb: 'Berat Badan harus berada pada rentang wajar 2–25 kg.',
              nik: 'NIK harus 16 angka. Anda baru mengisi 14 angka.',
            }}
            onRetry={() => {}}
          />
        </Kartu>

        {/* 8. KeadaanKosong, Spinner & Skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <KeadaanKosong
            title="Belum ada riwayat pemeriksaan"
            description="Data akan muncul setelah pemeriksaan pertama dicatat oleh kader."
            actionLabel="Tambah Warga Baru"
            actionIcon={UserPlus}
            onAction={() => {}}
          />

          <Kartu className="flex flex-col gap-4">
            <h2 className="text-h2 font-semibold text-primary">8. Spinner & Skeleton</h2>
            <Spinner />
            <SkeletonCard />
            <Skeleton className="h-4 w-1/2" />
          </Kartu>
        </div>
      </main>

      <Dialog
        open={dialogOpen}
        title="Simpan data pemeriksaan?"
        description="Pastikan berat badan 9.4 kg dan data lainnya sudah sesuai sebelum disimpan."
        confirmLabel="Simpan"
        cancelLabel="Periksa Lagi"
        onConfirm={() => {
          setDialogOpen(false);
          setToastOpen(true);
        }}
        onCancel={() => setDialogOpen(false)}
      />
    </div>
  );
}

export default KomponenPreviewPage;
