export const LABEL_KATEGORI = {
  bayi_balita: 'Bayi/Balita',
  remaja: 'Remaja',
  usia_produktif: 'Usia Produktif',
  lansia: 'Lansia',
};

export const DAFTAR_KATEGORI = [
  {
    value: 'bayi_balita',
    label: 'Bayi/Balita',
    deskripsi: 'Usia 0 sampai di bawah 5 tahun',
  },
  {
    value: 'remaja',
    label: 'Remaja',
    deskripsi: 'Usia 10 sampai 18 tahun',
  },
  {
    value: 'usia_produktif',
    label: 'Usia Produktif',
    deskripsi: 'Usia 19 sampai 59 tahun',
  },
  {
    value: 'lansia',
    label: 'Lansia',
    deskripsi: 'Usia 60 tahun ke atas',
  },
];

/**
 * Menghitung umur dalam tahun, bulan, dan total bulan dari tanggal lahir (YYYY-MM-DD).
 */
export function hitungUmur(tanggalLahir, refDate = new Date()) {
  if (!tanggalLahir) {
    return { tahun: null, bulan: null, totalBulan: null, label: '-' };
  }

  let tahunLahir;
  let bulanLahir;
  let hariLahir;

  if (typeof tanggalLahir === 'string' && /^\d{4}-\d{2}-\d{2}/.test(tanggalLahir)) {
    const [y, m, d] = tanggalLahir.slice(0, 10).split('-').map(Number);
    const cekTanggal = new Date(y, m - 1, d);
    if (
      cekTanggal.getFullYear() !== y ||
      cekTanggal.getMonth() !== m - 1 ||
      cekTanggal.getDate() !== d
    ) {
      return { tahun: null, bulan: null, totalBulan: null, label: '-' };
    }
    tahunLahir = y;
    bulanLahir = m - 1;
    hariLahir = d;
  } else {
    const parsed = new Date(tanggalLahir);
    if (Number.isNaN(parsed.getTime())) {
      return { tahun: null, bulan: null, totalBulan: null, label: '-' };
    }
    tahunLahir = parsed.getFullYear();
    bulanLahir = parsed.getMonth();
    hariLahir = parsed.getDate();
  }

  let tahun = refDate.getFullYear() - tahunLahir;
  let bulan = refDate.getMonth() - bulanLahir;
  const selisihHari = refDate.getDate() - hariLahir;

  if (selisihHari < 0) {
    bulan -= 1;
  }
  if (bulan < 0) {
    tahun -= 1;
    bulan += 12;
  }

  if (tahun < 0) {
    return { tahun: null, bulan: null, totalBulan: null, label: '-' };
  }

  const totalBulan = tahun * 12 + bulan;
  let label = '';
  if (tahun === 0) {
    label = `${bulan} bulan`;
  } else if (bulan === 0) {
    label = `${tahun} tahun`;
  } else {
    label = `${tahun} tahun ${bulan} bulan`;
  }

  return { tahun, bulan, totalBulan, label };
}

/**
 * Saran kategori otomatis dari umur (asumsi di doc/ASSUMPTIONS.md):
 * - 0 s.d. < 5 tahun: bayi_balita
 * - 5 s.d. 9 tahun: null (tanpa saran, kader memilih manual)
 * - 10 s.d. 18 tahun: remaja
 * - 19 s.d. 59 tahun: usia_produktif
 * - >= 60 tahun: lansia
 */
export function saranKategoriDariUmur(tanggalLahir, refDate = new Date()) {
  const { tahun } = hitungUmur(tanggalLahir, refDate);
  if (tahun === null) return null;
  if (tahun < 5) return 'bayi_balita';
  if (tahun >= 10 && tahun <= 18) return 'remaja';
  if (tahun >= 19 && tahun <= 59) return 'usia_produktif';
  if (tahun >= 60) return 'lansia';
  return null;
}
