import { useId } from 'react';
import { AlertCircle, Calendar } from 'lucide-react';

/**
 * Input tanggal bawaan browser berukuran besar (>= 56 px) sesuai DESIGN §6.4.
 */
export function SelectTanggal({
  id,
  label,
  value,
  onChange,
  helperText,
  error,
  min,
  max,
  required = false,
  disabled = false,
  className = '',
}) {
  const generatedId = useId();
  const inputId = id || generatedId;
  const helperId = helperText ? `${inputId}-helper` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const describedBy = [helperId, errorId].filter(Boolean).join(' ') || undefined;

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label ? (
        <label htmlFor={inputId} className="text-body font-semibold text-ink">
          {label}
          {required ? (
            <span className="text-danger ml-1" aria-hidden="true">
              *
            </span>
          ) : null}
        </label>
      ) : null}

      {helperText ? (
        <p id={helperId} className="text-caption text-ink-soft">
          {helperText}
        </p>
      ) : null}

      <div
        className={[
          'flex items-center rounded-md border-2 bg-white min-h-comfort px-4 gap-3 transition-colors duration-150',
          disabled ? 'bg-cream/60 border-cream-dark text-ink-muted' : '',
          error
            ? 'border-danger focus-within:border-danger'
            : 'border-cream-dark focus-within:border-primary',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        <Calendar className="w-6 h-6 text-primary shrink-0" strokeWidth={2.25} aria-hidden="true" />
        <input
          id={inputId}
          type="date"
          value={value ?? ''}
          min={min}
          max={max}
          required={required}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          onChange={(e) => onChange?.(e.target.value)}
          className="w-full bg-transparent py-3 text-body text-ink focus:outline-none"
        />
      </div>

      {error ? (
        <p
          id={errorId}
          role="alert"
          className="flex items-start gap-2 text-caption text-danger font-medium mt-0.5"
        >
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" strokeWidth={2.25} aria-hidden="true" />
          <span>{error}</span>
        </p>
      ) : null}
    </div>
  );
}

export default SelectTanggal;
