import { useEffect } from 'react';
import { Calendar, UserCheck, X } from 'lucide-react';
import { formatAngkaId, formatUmurRingkas } from '../../utils/formatAngka';
import { formatNamaBulan, formatTanggalSingkat, formatWaktuJam } from '../../utils/formatTanggal';
import { maskNik } from '../../utils/maskNik';
import { LABEL_KATEGORI, hitungUmur } from '../../utils/umur';
import { Button, Chip } from '../ui';

const DEFINISI_FIELD_KATEGORI = {
  bayi_balita: [
    { key: 'bb', label: 'Berat Badan', satuan: 'kg' },
    { key: 'tb', label: 'Tinggi/Panjang Badan', satuan: 'cm' },
    { key: 'lingkar_kepala', label: 'Lingkar Kepala', satuan: 'cm' },
    { key: 'lila', label: 'Lingkar Lengan Atas', satuan: 'cm' },
  ],
  remaja: [
    { key: 'bb', label: 'Berat Badan', satuan: 'kg' },
    { key: 'tb', label: 'Tinggi Badan', satuan: 'cm' },
    { key: 'lingkar_pinggang', label: 'Lingkar Pinggang', satuan: 'cm' },
    { key: 'lila', label: 'Lingkar Lengan Atas', satuan: 'cm' },
  ],
  usia_produktif: [
    { key: 'bb', label: 'Berat Badan', satuan: 'kg' },
    { key: 'tb', label: 'Tinggi Badan', satuan: 'cm' },
    { key: 'lingkar_pinggang', label: 'Lingkar Pinggang', satuan: 'cm' },
    { key: 'lila', label: 'Lingkar Lengan Atas', satuan: 'cm' },
  ],
  lansia: [
    { key: 'bb', label: 'Berat Badan', satuan: 'kg' },
    { key: 'tb', label: 'Tinggi Badan', satuan: 'cm' },
    { key: 'lingkar_pinggang', label: 'Lingkar Pinggang', satuan: 'cm' },
    { key: 'lila', label: 'Lingkar Lengan Atas', satuan: 'cm' },
  ],
};

function getStatusCatatan(pemeriksaan) {
  const catatanLower = String(pemeriksaan?.catatan || '').toLowerCase();
  if (catatanLower.includes('perlu dicek ulang')) {
    return { variant: 'perhatian', label: 'Perlu dicek ulang' };
  }
  return { variant: 'sukses', label: 'Terisi' };
}

function formatDomisili(warga) {
  if (!warga) return '-';
  const parts = [];
  if (warga.rt !== null && warga.rt !== undefined && warga.rt !== '') {
    parts.push(`RT ${String(warga.rt).padStart(2, '0')}`);
  }
  if (warga.rw !== null && warga.rw !== undefined && warga.rw !== '') {
    parts.push(`RW ${String(warga.rw).padStart(2, '0')}`);
  }
  if (parts.length > 0) return parts.join(' / ');
  return warga.alamat || '-';
}

/**
 * Modal detail satu catatan pemeriksaan bulanan, menampilkan field sesuai kategori warga.
 * Mengikuti gaya modal Figma (Detail Aktivitas & Ringkasan Pemeriksaan) dalam ruang lingkup MVP.
 */
export function ModalDetailPemeriksaan({ open, pemeriksaan, warga, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose?.();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open || !pemeriksaan) return null;

  const kategori = warga?.kategori || 'bayi_balita';
  const daftarField =
    DEFINISI_FIELD_KATEGORI[kategori] || DEFINISI_FIELD_KATEGORI.bayi_balita;
  const punyaTensi = kategori === 'usia_produktif' || kategori === 'lansia';
  const punyaImunisasi = kategori === 'bayi_balita';
  const statusInfo = getStatusCatatan(pemeriksaan);

  const umurObj = warga?.umur || hitungUmur(warga?.tanggal_lahir);
  const umurRingkas = formatUmurRingkas(umurObj, kategori);
  const periodeTeks = `${formatNamaBulan(pemeriksaan.periode_bulan)} ${
    pemeriksaan.periode_tahun
  }`;
  const jam = formatWaktuJam(pemeriksaan.created_at);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-detail-pemeriksaan-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-4 overflow-y-auto"
    >
      <div className="bg-white border border-cream-dark rounded-lg shadow-float max-w-3xl w-full p-6 flex flex-col gap-5 my-auto max-h-[92vh] overflow-y-auto">
        {/* Header Modal */}
        <div className="flex items-start justify-between gap-4 border-b border-cream-dark pb-4">
          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center px-3 py-1 rounded-sm bg-primary-tint text-primary text-caption font-semibold">
                Detail Pemeriksaan
              </span>
              <span className="text-caption font-semibold text-ink-soft">
                Periode {periodeTeks}
              </span>
            </div>

            <h2
              id="modal-detail-pemeriksaan-title"
              className="text-h1 font-bold text-primary"
            >
              {warga?.nama || 'Detail Pemeriksaan Warga'}
            </h2>

            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center px-3 py-1 rounded-sm bg-primary-tint text-primary text-caption font-semibold">
                {LABEL_KATEGORI[kategori] || kategori}
              </span>
              <Chip variant={statusInfo.variant}>{statusInfo.label}</Chip>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail pemeriksaan"
            className="min-w-[48px] min-h-[48px] inline-flex items-center justify-center rounded-md border border-cream-dark text-ink-soft hover:bg-cream/60 hover:text-ink transition-colors shrink-0"
          >
            <X className="w-5 h-5" strokeWidth={2.25} aria-hidden="true" />
          </button>
        </div>

        {/* Informasi Identitas Ringkas */}
        {warga ? (
          <div className="rounded-md bg-[#FBF8F0] border border-cream-dark p-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <p className="text-caption text-ink-soft">NIK Warga</p>
              <p className="text-body font-semibold text-ink">{maskNik(warga.nik)}</p>
            </div>
            <div>
              <p className="text-caption text-ink-soft">Umur</p>
              <p className="text-body font-semibold text-ink">{umurRingkas}</p>
            </div>
            <div>
              <p className="text-caption text-ink-soft">Domisili</p>
              <p className="text-body font-semibold text-ink">{formatDomisili(warga)}</p>
            </div>
            {kategori === 'bayi_balita' && warga.nama_wali ? (
              <div>
                <p className="text-caption text-ink-soft">Orang Tua / Wali</p>
                <p className="text-body font-semibold text-ink">{warga.nama_wali}</p>
              </div>
            ) : null}
          </div>
        ) : null}

        {/* Hasil Pemeriksaan Dinamis Per Kategori */}
        <section aria-label="Hasil pengukuran pemeriksaan" className="flex flex-col gap-3">
          <h3 className="text-h3 font-semibold text-ink">Hasil Pengukuran</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {daftarField.map((field) => {
              const rawNilai = pemeriksaan[field.key];
              const terisi = rawNilai !== null && rawNilai !== undefined;

              return (
                <div
                  key={field.key}
                  className="rounded-md bg-white border border-cream-dark p-4 flex flex-col justify-between gap-2"
                >
                  <p className="text-caption font-semibold text-ink-soft">{field.label}</p>
                  <p className="flex items-baseline gap-1.5">
                    <span className="text-h1 font-bold text-primary">
                      {terisi ? formatAngkaId(rawNilai) : '-'}
                    </span>
                    <span className="text-caption font-semibold text-ink-soft">
                      {field.satuan}
                    </span>
                  </p>
                  <div>
                    <Chip variant={terisi ? 'sukses' : 'kosong'}>
                      {terisi ? 'Terisi' : 'Belum diukur'}
                    </Chip>
                  </div>
                </div>
              );
            })}

            {punyaTensi ? (
              <div className="rounded-md bg-white border border-cream-dark p-4 flex flex-col justify-between gap-2 sm:col-span-2">
                <p className="text-caption font-semibold text-ink-soft">
                  Tekanan Darah (Sistolik / Diastolik)
                </p>
                <p className="flex items-baseline gap-1.5">
                  <span className="text-h1 font-bold text-primary">
                    {pemeriksaan.sistolik !== null && pemeriksaan.diastolik !== null
                      ? `${pemeriksaan.sistolik}/${pemeriksaan.diastolik}`
                      : '-'}
                  </span>
                  <span className="text-caption font-semibold text-ink-soft">mmHg</span>
                </p>
                <div>
                  <Chip
                    variant={
                      pemeriksaan.sistolik !== null && pemeriksaan.diastolik !== null
                        ? 'sukses'
                        : 'kosong'
                    }
                  >
                    {pemeriksaan.sistolik !== null && pemeriksaan.diastolik !== null
                      ? 'Terisi'
                      : 'Belum diukur'}
                  </Chip>
                </div>
              </div>
            ) : null}

            {punyaImunisasi ? (
              <div className="rounded-md bg-white border border-cream-dark p-4 flex flex-col justify-between gap-2 sm:col-span-2 lg:col-span-4">
                <p className="text-caption font-semibold text-ink-soft">
                  Status Suntik Imunisasi Bulan Ini
                </p>
                <p className="text-body font-semibold text-ink">
                  {pemeriksaan.imunisasi_diberikan === true
                    ? `Diberikan${
                        pemeriksaan.jenis_imunisasi
                          ? ` — ${pemeriksaan.jenis_imunisasi}`
                          : ''
                      }`
                    : pemeriksaan.imunisasi_diberikan === false
                    ? 'Tidak diberikan bulan ini'
                    : 'Belum diukur'}
                </p>
                <div>
                  <Chip
                    variant={
                      pemeriksaan.imunisasi_diberikan !== null ? 'sukses' : 'kosong'
                    }
                  >
                    {pemeriksaan.imunisasi_diberikan !== null
                      ? 'Terisi'
                      : 'Belum diukur'}
                  </Chip>
                </div>
              </div>
            ) : null}
          </div>
        </section>

        {/* Pelaksanaan & Catatan */}
        <div className="rounded-md bg-[#FBF8F0] border border-cream-dark px-4 py-3.5 flex flex-wrap items-center justify-between gap-3 text-caption">
          <div className="flex items-center gap-2 text-ink">
            <Calendar className="w-5 h-5 text-primary shrink-0" strokeWidth={2.25} aria-hidden="true" />
            <span>
              Tanggal periksa:{' '}
              <strong>
                {formatTanggalSingkat(pemeriksaan.tanggal_periksa)}
                {jam ? `, ${jam}` : ''}
              </strong>
            </span>
          </div>

          <div className="flex items-center gap-2 text-ink">
            <UserCheck className="w-5 h-5 text-primary shrink-0" strokeWidth={2.25} aria-hidden="true" />
            <span>
              Pemeriksa: <strong>{pemeriksaan.kader_nama || 'Kader Posyandu'}</strong>
            </span>
          </div>
        </div>

        {pemeriksaan.catatan ? (
          <div className="rounded-md bg-primary-tint/50 border border-primary/20 p-4">
            <p className="text-caption font-semibold text-primary">Catatan Pemeriksaan</p>
            <p className="text-body text-ink mt-1">{pemeriksaan.catatan}</p>
          </div>
        ) : null}

        <div className="flex justify-end pt-2 border-t border-cream-dark">
          <Button variant="outline" onClick={onClose}>
            Tutup
          </Button>
        </div>
      </div>
    </div>
  );
}

export default ModalDetailPemeriksaan;
