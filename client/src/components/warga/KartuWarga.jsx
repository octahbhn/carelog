import { ArrowRight, Baby, User, Users } from 'lucide-react';
import { formatUmurRingkas } from '../../utils/formatAngka';
import { maskNik } from '../../utils/maskNik';
import { LABEL_KATEGORI, hitungUmur } from '../../utils/umur';
import { Chip, Kartu } from '../ui';

const IKON_KATEGORI = {
  bayi_balita: Baby,
  remaja: User,
  usia_produktif: Users,
  lansia: User,
};

function formatDomisili(warga) {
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
 * Kartu hasil pencarian warga yang seluruh areanya dapat ditekan (DESIGN §6.11).
 * Menampilkan identitas ringkas, NIK tersamarkan, kategori, umur, wali/RT-RW, dan status bulan ini.
 */
export function KartuWarga({ warga, mode = 'profil', onSelect }) {
  if (!warga) return null;

  const IkonKategori = IKON_KATEGORI[warga.kategori] || User;
  const labelKategori = LABEL_KATEGORI[warga.kategori] || warga.kategori || '-';
  const jenisKelaminLabel =
    warga.jenis_kelamin === 'L'
      ? 'Laki-laki'
      : warga.jenis_kelamin === 'P'
      ? 'Perempuan'
      : '-';

  const umurObj = warga.umur || hitungUmur(warga.tanggal_lahir);
  const umurRingkas = formatUmurRingkas(umurObj, warga.kategori);
  const sudahDiperiksa = Boolean(warga.sudah_diperiksa_bulan_ini);
  const isBayi = warga.kategori === 'bayi_balita';

  const teksAksi =
    mode === 'periksa'
      ? sudahDiperiksa
        ? 'Lihat / Periksa Bulan Ini'
        : 'Mulai Pemeriksaan'
      : 'Buka Profil';

  return (
    <Kartu
      interactive
      onClick={() => onSelect?.(warga)}
      aria-label={`${teksAksi} untuk ${warga.nama}`}
      className="p-5 sm:p-6 hover:shadow-float focus-visible:outline-none"
    >
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="flex items-start gap-4 flex-1 min-w-0">
          <div className="w-14 h-14 rounded-md bg-primary-tint text-primary flex items-center justify-center shrink-0">
            <IkonKategori className="w-7 h-7" strokeWidth={2.25} aria-hidden="true" />
          </div>

          <div className="flex-1 min-w-0 flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <h3 className="text-h3 font-bold text-ink truncate">{warga.nama}</h3>

              <span className="inline-flex items-center px-3 py-1 rounded-sm bg-primary-tint text-primary text-caption font-semibold">
                {labelKategori}
              </span>

              <span className="inline-flex items-center px-3 py-1 rounded-sm bg-cream text-ink-soft border border-cream-dark text-caption font-medium">
                {jenisKelaminLabel}
              </span>

              {sudahDiperiksa ? (
                <Chip variant="sukses">Terisi</Chip>
              ) : (
                <Chip variant="kosong">Belum diukur</Chip>
              )}
            </div>

            <div className="rounded-md bg-[#FBF8F0] border border-cream-dark px-4 py-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <p className="text-caption text-ink-soft">NIK</p>
                <p className="text-body font-semibold text-ink tracking-wide">
                  {maskNik(warga.nik)}
                </p>
              </div>

              <div>
                <p className="text-caption text-ink-soft">Umur</p>
                <p className="text-body font-semibold text-ink">{umurRingkas}</p>
              </div>

              <div>
                {isBayi && warga.nama_wali ? (
                  <>
                    <p className="text-caption text-ink-soft">Orang Tua / Wali</p>
                    <p className="text-body font-semibold text-ink truncate">
                      {warga.nama_wali}
                    </p>
                  </>
                ) : (
                  <>
                    <p className="text-caption text-ink-soft">Domisili</p>
                    <p className="text-body font-semibold text-ink truncate">
                      {formatDomisili(warga)}
                    </p>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="shrink-0 flex items-center justify-end">
          <span
            className={[
              'inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-2.5 rounded-md text-body font-semibold border-2 transition-colors',
              mode === 'periksa'
                ? 'bg-primary-tint text-primary border-primary'
                : 'bg-white text-primary border-primary',
            ].join(' ')}
          >
            <span>{teksAksi}</span>
            <ArrowRight className="w-5 h-5 shrink-0" strokeWidth={2.25} aria-hidden="true" />
          </span>
        </div>
      </div>
    </Kartu>
  );
}

export default KartuWarga;
