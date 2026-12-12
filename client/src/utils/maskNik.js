/**
 * Menyamarkan NIK 16 digit agar hanya 4 digit awal dan 4 digit akhir yang terlihat.
 */
export function maskNik(nik = '') {
  if (nik === null || nik === undefined) return '-';
  const clean = String(nik).trim();
  if (clean.length < 8) return clean || '-';
  return `${clean.slice(0, 4)}••••••••${clean.slice(-4)}`;
}
