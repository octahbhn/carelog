/**
 * Memformat angka menggunakan koma desimal Indonesia (contoh: 9.4 -> "9,4", 120 -> "120").
 */
export function formatAngkaId(nilai, maxDesimal = 2) {
  if (nilai === null || nilai === undefined || nilai === '') return '-';
  const num = Number(nilai);
  if (!Number.isFinite(num)) return '-';

  return num.toLocaleString('id-ID', {
    minimumFractionDigits: 0,
    maximumFractionDigits: maxDesimal,
  });
}

/**
 * Memformat selisih perubahan angka dengan koma desimal Indonesia.
 */
export function formatSelisihAngka(selisih, maxDesimal = 1) {
  if (selisih === null || selisih === undefined) return '-';
  const num = Math.abs(Number(selisih));
  if (!Number.isFinite(num)) return '-';

  return num.toLocaleString('id-ID', {
    minimumFractionDigits: 0,
    maximumFractionDigits: maxDesimal,
  });
}

/**
 * Menampilkan umur bayi/balita (< 5 tahun) dalam satuan bulan (mis. "28 bulan"),
 * sedangkan kategori lainnya memakai format tahun (mis. "15 tahun", "66 tahun").
 */
export function formatUmurRingkas(umurObj, kategori) {
  if (!umurObj || umurObj.tahun === null || umurObj.tahun === undefined) return '-';
  if (kategori === 'bayi_balita' || umurObj.tahun < 5) {
    return `${umurObj.totalBulan ?? umurObj.tahun * 12} bulan`;
  }
  return `${umurObj.tahun} tahun`;
}
