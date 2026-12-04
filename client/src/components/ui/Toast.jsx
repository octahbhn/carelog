import { useEffect } from 'react';
import { Check, X } from 'lucide-react';

/**
 * PesanSukses / Toast terinspirasi dari Notif Simpan.png di Figma:
 * kartu putih beraksen garis kiri hijau, ikon centang dalam lingkaran, dan tombol tutup manual.
 * Durasi tampil dijaga minimal 6 detik sesuai DESIGN §6.9 dan AGENTS.md bagian E.
 */
export function Toast({
  open = true,
  title = 'Data Berhasil Disimpan!',
  message,
  duration = 6000,
  onClose,
  className = '',
}) {
  useEffect(() => {
    if (!open || !onClose || duration <= 0) return undefined;
    const safeDuration = Math.max(duration, 6000);
    const timer = setTimeout(() => {
      onClose();
    }, safeDuration);
    return () => clearTimeout(timer);
  }, [open, duration, onClose]);

  if (!open) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className={[
        'bg-white border border-cream-dark border-l-4 border-l-success rounded-md shadow-float p-4 flex items-start gap-4 max-w-md w-full',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="w-11 h-11 rounded-full bg-success-bg flex items-center justify-center shrink-0">
        <span className="w-7 h-7 rounded-full bg-success text-white flex items-center justify-center">
          <Check className="w-4 h-4" strokeWidth={2.75} aria-hidden="true" />
        </span>
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-body font-semibold text-primary">{title}</p>
        {message ? <p className="text-caption text-ink-soft mt-0.5">{message}</p> : null}
      </div>

      {onClose ? (
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup pemberitahuan"
          className="min-w-[48px] min-h-[48px] -mr-2 -mt-2 inline-flex items-center justify-center rounded-md text-ink-soft hover:bg-cream/60 hover:text-ink transition-colors"
        >
          <X className="w-5 h-5" strokeWidth={2.25} aria-hidden="true" />
        </button>
      ) : null}
    </div>
  );
}

export default Toast;
