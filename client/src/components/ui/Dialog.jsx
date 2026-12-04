import { useEffect } from 'react';
import { X } from 'lucide-react';
import Button from './Button';

/**
 * Dialog konfirmasi sesuai DESIGN §6.8:
 * judul jelas + kalimat pendek + dua tombol besar bertumpuk (Primary/Danger di atas, Outline di bawah).
 */
export function Dialog({
  open,
  title,
  description,
  confirmLabel = 'Simpan',
  cancelLabel = 'Periksa Lagi',
  danger = false,
  loading = false,
  onConfirm,
  onCancel,
  children,
}) {
  useEffect(() => {
    if (!open) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && !loading) {
        onCancel?.();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, loading, onCancel]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="carelog-dialog-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-4"
    >
      <div className="bg-white border border-cream-dark rounded-lg shadow-float max-w-lg w-full p-6 flex flex-col gap-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1.5">
            <h2 id="carelog-dialog-title" className="text-h2 font-semibold text-ink">
              {title}
            </h2>
            {description ? (
              <p className="text-body text-ink-soft">{description}</p>
            ) : null}
          </div>

          <button
            type="button"
            disabled={loading}
            onClick={onCancel}
            aria-label="Tutup dialog"
            className="min-w-[48px] min-h-[48px] inline-flex items-center justify-center rounded-md border border-cream-dark text-ink-soft hover:bg-cream/60 hover:text-ink transition-colors"
          >
            <X className="w-5 h-5" strokeWidth={2.25} aria-hidden="true" />
          </button>
        </div>

        {children ? <div>{children}</div> : null}

        <div className="flex flex-col gap-3">
          <Button
            variant={danger ? 'danger' : 'primary'}
            fullWidth
            loading={loading}
            onClick={onConfirm}
          >
            {confirmLabel}
          </Button>
          <Button
            variant="outline"
            fullWidth
            disabled={loading}
            onClick={onCancel}
          >
            {cancelLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}

export default Dialog;
