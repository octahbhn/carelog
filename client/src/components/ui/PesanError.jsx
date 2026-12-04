import { AlertCircle, RefreshCw } from 'lucide-react';
import Button from './Button';

/**
 * Kartu pesan error yang menjelaskan apa yang salah dan langkah perbaikannya.
 */
export function PesanError({
  title = 'Terjadi Kesalahan',
  message,
  errors,
  onRetry,
  retryLabel = 'Coba Lagi',
  className = '',
}) {
  const fieldMessages =
    errors && typeof errors === 'object' ? Object.values(errors).filter(Boolean) : [];

  return (
    <div
      role="alert"
      className={[
        'bg-danger-bg border border-danger/30 border-l-4 border-l-danger rounded-md p-4 flex flex-col gap-3',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="flex items-start gap-3">
        <AlertCircle className="w-6 h-6 text-danger shrink-0 mt-0.5" strokeWidth={2.25} aria-hidden="true" />
        <div className="flex-1 min-w-0">
          <p className="text-body font-semibold text-danger">{title}</p>
          {message ? <p className="text-caption text-ink mt-1">{message}</p> : null}
          {fieldMessages.length > 0 ? (
            <ul className="list-disc pl-5 mt-2 space-y-1 text-caption text-ink">
              {fieldMessages.map((msg, idx) => (
                <li key={idx}>{msg}</li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>

      {onRetry ? (
        <div>
          <Button variant="outline" size="compact" icon={RefreshCw} onClick={onRetry}>
            {retryLabel}
          </Button>
        </div>
      ) : null}
    </div>
  );
}

export default PesanError;
