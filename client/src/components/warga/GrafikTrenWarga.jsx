import { useMemo, useState } from 'react';
import { LineChart as LineChartIcon, Table as TableIcon } from 'lucide-react';
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { formatAngkaId, formatSelisihAngka } from '../../utils/formatAngka';
import { formatNamaBulan, formatTanggalSingkat } from '../../utils/formatTanggal';
import { Button, Kartu, KeadaanKosong } from '../ui';

const METRIK_PER_KATEGORI = {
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
    { key: 'sistolik', label: 'Tekanan Darah Sistolik', satuan: 'mmHg' },
    { key: 'diastolik', label: 'Tekanan Darah Diastolik', satuan: 'mmHg' },
  ],
  lansia: [
    { key: 'bb', label: 'Berat Badan', satuan: 'kg' },
    { key: 'tb', label: 'Tinggi Badan', satuan: 'cm' },
    { key: 'lingkar_pinggang', label: 'Lingkar Pinggang', satuan: 'cm' },
    { key: 'lila', label: 'Lingkar Lengan Atas', satuan: 'cm' },
    { key: 'sistolik', label: 'Tekanan Darah Sistolik', satuan: 'mmHg' },
    { key: 'diastolik', label: 'Tekanan Darah Diastolik', satuan: 'mmHg' },
  ],
};

function buatKalimatKesimpulan(titikData, metrik) {
  if (!titikData || titikData.length === 0) {
    return `Belum ada catatan ${metrik.label.toLowerCase()} untuk ditampilkan pada grafik.`;
  }

  const terakhir = titikData[titikData.length - 1];
  if (titikData.length === 1) {
    return `Baru terdapat 1 catatan ${metrik.label.toLowerCase()}: ${formatAngkaId(
      terakhir.nilai
    )} ${metrik.satuan} pada ${terakhir.periodeLengkap}.`;
  }

  const sebelumnya = titikData[titikData.length - 2];
  const selisih = terakhir.nilai - sebelumnya.nilai;

  if (Math.abs(selisih) < 0.001) {
    return `${metrik.label} tetap sama sebesar ${formatAngkaId(terakhir.nilai)} ${
      metrik.satuan
    } dibanding pemeriksaan sebelumnya (${sebelumnya.periodeLengkap}).`;
  }

  const arah = selisih > 0 ? 'naik' : 'turun';
  return `${metrik.label} ${arah} ${formatSelisihAngka(selisih)} ${
    metrik.satuan
  } pada ${terakhir.periodeLengkap} (${formatAngkaId(terakhir.nilai)} ${
    metrik.satuan
  } dibanding ${formatAngkaId(sebelumnya.nilai)} ${metrik.satuan} sebelumnya).`;
}

function TooltipGrafik({ active, payload, metrik }) {
  if (!active || !payload || payload.length === 0) return null;
  const item = payload[0]?.payload;
  if (!item) return null;

  return (
    <div className="bg-white border-2 border-primary rounded-md shadow-float px-4 py-3 text-caption">
      <p className="font-semibold text-ink">{item.periodeLengkap}</p>
      <p className="text-body font-bold text-primary mt-1">
        {formatAngkaId(item.nilai)} {metrik.satuan}
      </p>
      <p className="text-caption text-ink-soft mt-0.5">
        Tanggal periksa: {formatTanggalSingkat(item.tanggal_periksa)}
      </p>
    </div>
  );
}

/**
 * Grafik tren satu ukuran per grafik sesuai DESIGN §6.10:
 * - Pilihan ukuran melalui tombol tab berukuran besar bernama lengkap.
 * - Garis 3 px warna #16587B, titik besar, label sumbu >= 16 px.
 * - Kalimat kesimpulan netral (tanpa diagnosis medis) + tombol "Lihat sebagai tabel".
 */
export function GrafikTrenWarga({ riwayat = [], kategori = 'bayi_balita' }) {
  const daftarMetrik = useMemo(
    () => METRIK_PER_KATEGORI[kategori] || METRIK_PER_KATEGORI.bayi_balita,
    [kategori]
  );

  const [metrikAktifKey, setMetrikAktifKey] = useState(daftarMetrik[0]?.key || 'bb');
  const [modeTabel, setModeTabel] = useState(false);

  const metrikAktif =
    daftarMetrik.find((m) => m.key === metrikAktifKey) || daftarMetrik[0];

  const dataKronologis = useMemo(() => {
    return [...riwayat]
      .filter((item) => {
        const val = item?.[metrikAktif.key];
        return val !== null && val !== undefined && Number.isFinite(Number(val));
      })
      .sort((a, b) => {
        if (a.periode_tahun !== b.periode_tahun) return a.periode_tahun - b.periode_tahun;
        if (a.periode_bulan !== b.periode_bulan) return a.periode_bulan - b.periode_bulan;
        return String(a.tanggal_periksa || '').localeCompare(String(b.tanggal_periksa || ''));
      })
      .map((item) => {
        const namaBulan = formatNamaBulan(item.periode_bulan);
        const bulanSingkat = namaBulan === '-' ? item.periode_bulan : namaBulan.slice(0, 3);
        return {
          id: item.id,
          periodeLabel: `${bulanSingkat} ${item.periode_tahun}`,
          periodeLengkap: `${namaBulan} ${item.periode_tahun}`,
          tanggal_periksa: item.tanggal_periksa,
          nilai: Number(item[metrikAktif.key]),
        };
      });
  }, [riwayat, metrikAktif]);

  const kesimpulan = useMemo(
    () => buatKalimatKesimpulan(dataKronologis, metrikAktif),
    [dataKronologis, metrikAktif]
  );

  return (
    <Kartu className="p-6 flex flex-col gap-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-h2 font-semibold text-ink">Grafik Tren Pemeriksaan</h2>
          <p className="text-caption text-ink-soft mt-1">
            Menampilkan satu ukuran per grafik agar perubahan mudah dibaca.
          </p>
        </div>

        <Button
          variant="outline"
          size="compact"
          icon={modeTabel ? LineChartIcon : TableIcon}
          onClick={() => setModeTabel((prev) => !prev)}
        >
          {modeTabel ? 'Lihat sebagai grafik' : 'Lihat sebagai tabel'}
        </Button>
      </div>

      {/* Pemilih ukuran berbentuk tombol besar */}
      <div
        role="tablist"
        aria-label="Pilih ukuran grafik tren"
        className="flex flex-wrap gap-3"
      >
        {daftarMetrik.map((metrik) => {
          const aktif = metrik.key === metrikAktif.key;
          return (
            <button
              key={metrik.key}
              type="button"
              role="tab"
              aria-selected={aktif}
              onClick={() => setMetrikAktifKey(metrik.key)}
              className={[
                'min-h-[48px] px-4 py-2.5 rounded-md text-caption font-semibold border-2 transition-colors',
                aktif
                  ? 'bg-primary-tint text-primary border-primary'
                  : 'bg-white text-ink border-cream-dark hover:bg-primary-tint/40',
              ].join(' ')}
            >
              {metrik.label} ({metrik.satuan})
            </button>
          );
        })}
      </div>

      {dataKronologis.length === 0 ? (
        <KeadaanKosong
          title={`Belum ada data ${metrikAktif.label}`}
          description="Data grafik akan muncul setelah pemeriksaan dengan ukuran ini tercatat."
        />
      ) : modeTabel ? (
        <div className="overflow-x-auto rounded-md border border-cream-dark">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-primary text-white text-caption font-semibold">
                <th className="py-3.5 px-4">Periode</th>
                <th className="py-3.5 px-4">Tanggal Periksa</th>
                <th className="py-3.5 px-4">
                  {metrikAktif.label} ({metrikAktif.satuan})
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cream-dark text-body">
              {dataKronologis.map((row) => (
                <tr key={row.id} className="bg-white even:bg-[#FBF8F0]">
                  <td className="py-3.5 px-4 font-semibold text-ink">
                    {row.periodeLengkap}
                  </td>
                  <td className="py-3.5 px-4 text-ink-soft">
                    {formatTanggalSingkat(row.tanggal_periksa)}
                  </td>
                  <td className="py-3.5 px-4 font-bold text-primary">
                    {formatAngkaId(row.nilai)} {metrikAktif.satuan}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="w-full h-[300px] pt-2" aria-label={`Grafik ${metrikAktif.label}`}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={dataKronologis}
              margin={{ top: 12, right: 24, left: 8, bottom: 12 }}
            >
              <CartesianGrid stroke="#E8DFC8" strokeDasharray="4 4" />
              <XAxis
                dataKey="periodeLabel"
                tick={{ fontSize: 16, fill: '#12303F' }}
                tickMargin={10}
                stroke="#E8DFC8"
              />
              <YAxis
                tick={{ fontSize: 16, fill: '#12303F' }}
                tickFormatter={(val) => formatAngkaId(val)}
                domain={['auto', 'auto']}
                width={68}
                stroke="#E8DFC8"
              />
              <Tooltip content={<TooltipGrafik metrik={metrikAktif} />} />
              <Line
                type="monotone"
                dataKey="nilai"
                name={`${metrikAktif.label} (${metrikAktif.satuan})`}
                stroke="#16587B"
                strokeWidth={3}
                dot={{ r: 6, fill: '#16587B', stroke: '#FFFFFF', strokeWidth: 2 }}
                activeDot={{ r: 8, fill: '#0E3D57', stroke: '#FFFFFF', strokeWidth: 2 }}
                isAnimationActive={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Kalimat kesimpulan netral di bawah grafik */}
      <div className="rounded-md bg-primary-tint/60 border border-primary/20 px-4 py-3.5">
        <p className="text-body font-medium text-ink">{kesimpulan}</p>
      </div>
    </Kartu>
  );
}

export default GrafikTrenWarga;
