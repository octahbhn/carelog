import { AlertCircle, AlertTriangle, Check, Circle, Info } from 'lucide-react';

const CHIP_CONFIG = {
  sukses: {
    classes: 'bg-success-bg text-success border border-success/25',
    defaultIcon: Check,
  },
  perhatian: {
    classes: 'bg-warning-bg text-warning border border-warning/30',
    defaultIcon: AlertTriangle,
  },
  kosong: {
    classes: 'bg-cream text-ink-soft border border-cream-dark',
    defaultIcon: Circle,
  },
  info: {
    classes: 'bg-primary-tint text-primary border border-primary/25',
    defaultIcon: Info,
  },
  bahaya: {
    classes: 'bg-danger-bg text-danger border border-danger/25',
    defaultIcon: AlertCircle,
  },
};

/**
 * Chip status sesuai DESIGN §6.6 dan aturan aksesibilitas:
 * status tidak pernah hanya berupa warna, selalu menyertakan ikon dan teks.
 */
export function Chip({ variant = 'info', icon, children, className = '' }) {
  const config = CHIP_CONFIG[variant] || CHIP_CONFIG.info;
  const Icon = icon || config.defaultIcon;

  return (
    <span
      className={[
        'inline-flex items-center gap-2 min-h-[36px] px-3.5 py-1 rounded-sm text-caption font-semibold leading-snug',
        config.classes,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <Icon className="w-4 h-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
      <span>{children}</span>
    </span>
  );
}

export default Chip;
