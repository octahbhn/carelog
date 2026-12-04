import { FolderOpen } from 'lucide-react';
import Button from './Button';

/**
 * Tampilan keadaan kosong sesuai DESIGN §6.9:
 * ikon dalam kotak #E3EEF5, judul ramah, penjelasan singkat, dan satu tombol aksi opsional.
 */
export function KeadaanKosong({
  icon: Icon = FolderOpen,
  title = 'Belum ada data',
  description,
  actionLabel,
  actionIcon,
  onAction,
  className = '',
}) {
  return (
    <div
      className={[
        'bg-white border border-cream-dark rounded-lg shadow-card p-8 flex flex-col items-center text-center gap-4',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="w-16 h-16 rounded-md bg-primary-tint text-primary flex items-center justify-center">
        <Icon className="w-8 h-8" strokeWidth={2.25} aria-hidden="true" />
      </div>

      <div className="max-w-md flex flex-col gap-1.5">
        <h3 className="text-h3 font-semibold text-ink">{title}</h3>
        {description ? <p className="text-body text-ink-soft">{description}</p> : null}
      </div>

      {actionLabel && onAction ? (
        <Button variant="primary" icon={actionIcon} onClick={onAction} className="mt-1">
          {actionLabel}
        </Button>
      ) : null}
    </div>
  );
}

export default KeadaanKosong;
