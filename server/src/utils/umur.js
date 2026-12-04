/**
 * Menghitung umur dalam tahun dan bulan dari tanggal lahir (YYYY-MM-DD / Date).
 */
export function hitungUmur(tanggalLahir, refDate = new Date()) {
  let tahunLahir;
  let bulanLahir;
  let hariLahir;

  if (typeof tanggalLahir === 'string' && /^\d{4}-\d{2}-\d{2}/.test(tanggalLahir)) {
    const [y, m, d] = tanggalLahir.slice(0, 10).split('-').map(Number);
    tahunLahir = y;
    bulanLahir = m - 1;
    hariLahir = d;
  } else {
    const lahir = new Date(tanggalLahir);
    if (Number.isNaN(lahir.getTime())) {
      return { tahun: null, bulan: null, totalBulan: null, label: '-' };
    }
    tahunLahir = lahir.getFullYear();
    bulanLahir = lahir.getMonth();
    hariLahir = lahir.getDate();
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
    tahun = 0;
    bulan = 0;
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
