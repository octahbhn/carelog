/**
 * Indikator loading tenang sesuai DESIGN §9: selalu menyertakan teks "Sedang memuat data…".
 */
export function Spinner({ label = 'Sedang memuat data…', className = '' }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex items-center justify-center gap-3 py-6 text-body text-ink-soft ${className}`}
    >
      <span
        aria-hidden="true"
        className="w-7 h-7 rounded-full border-4 border-primary-tint border-t-primary animate-spin shrink-0"
      />
      <span className="font-medium text-ink">{label}</span>
    </div>
  );
}

export default Spinner;
