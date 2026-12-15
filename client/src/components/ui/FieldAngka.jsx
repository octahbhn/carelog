import { useId } from 'react';
import { AlertCircle, Minus, Plus } from 'lucide-react';

/**
 * FieldAngka terinspirasi dari Form Pemeriksaan Dinamis di Figma:
 * tombol - dan + besar, input numerik di tengah, satuan di kanan, serta koreksi cepat opsional.
 */
export function FieldAngka({
  id,
  label,
  value,
  onChange,
  satuan,
  step = 0.1,
  min,
  max,
  integerOnly = false,
  helperText,
  error,
  quickSteps = [],
  required = false,
  disabled = false,
  className = '',
}) {
  const generatedId = useId();
  const inputId = id || generatedId;
  const helperId = helperText ? `${inputId}-helper` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const describedBy = [helperId, errorId].filter(Boolean).join(' ') || undefined;

  const adjustValue = (delta) => {
    if (disabled || !onChange) return;
    const normalized =
      value === '' || value === null || value === undefined
        ? ''
        : String(value).trim().replace(',', '.');
    const current = normalized === '' ? 0 : Number(normalized);
    const base = Number.isFinite(current) ? current : 0;
    const precision = integerOnly ? 0 : 2;
    let next = Number((base + delta).toFixed(precision));
    if (min !== undefined && next < min) next = min;
    if (max !== undefined && next > max) next = max;
    onChange(String(next));
  };

  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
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
        {satuan ? (
          <span className="text-caption font-semibold text-primary bg-primary-tint px-3 py-0.5 rounded-sm">
            Satuan: {satuan}
          </span>
        ) : null}
      </div>

      {helperText ? (
        <p id={helperId} className="text-caption text-ink-soft">
          {helperText}
        </p>
      ) : null}

      <div className="flex items-stretch gap-3">
        <button
          type="button"
          disabled={disabled}
          onClick={() => adjustValue(-step)}
          aria-label={`Kurangi ${label || 'nilai'}`}
          className="min-w-[56px] min-h-comfort inline-flex items-center justify-center rounded-md border-2 border-cream-dark bg-white text-primary hover:bg-primary-tint active:scale-[0.98] disabled:bg-cream-dark disabled:text-ink-muted transition-colors duration-150"
        >
          <Minus className="w-6 h-6" strokeWidth={2.5} aria-hidden="true" />
        </button>

        <div
          className={[
            'flex-1 flex items-center rounded-md border-2 bg-white min-h-comfort overflow-hidden transition-colors duration-150',
            error
              ? 'border-danger focus-within:border-danger'
              : 'border-cream-dark focus-within:border-primary',
          ].join(' ')}
        >
          <input
            id={inputId}
            type="text"
            inputMode={integerOnly ? 'numeric' : 'decimal'}
            value={value ?? ''}
            disabled={disabled}
            required={required}
            aria-invalid={Boolean(error)}
            aria-describedby={describedBy}
            onChange={(e) => onChange?.(e.target.value)}
            className="w-full px-4 py-2 text-center text-h2 font-bold text-ink bg-transparent focus:outline-none"
          />
          {satuan ? (
            <span className="px-4 text-body font-semibold text-ink-soft border-l border-cream-dark bg-cream/40 h-full flex items-center shrink-0">
              {satuan}
            </span>
          ) : null}
        </div>

        <button
          type="button"
          disabled={disabled}
          onClick={() => adjustValue(step)}
          aria-label={`Tambah ${label || 'nilai'}`}
          className="min-w-[56px] min-h-comfort inline-flex items-center justify-center rounded-md border-2 border-cream-dark bg-white text-primary hover:bg-primary-tint active:scale-[0.98] disabled:bg-cream-dark disabled:text-ink-muted transition-colors duration-150"
        >
          <Plus className="w-6 h-6" strokeWidth={2.5} aria-hidden="true" />
        </button>
      </div>

      {quickSteps.length > 0 ? (
        <div className="flex flex-wrap items-center gap-2 mt-1">
          <span className="text-caption text-ink-soft mr-1">Koreksi cepat:</span>
          {quickSteps.map((delta) => (
            <button
              key={delta}
              type="button"
              disabled={disabled}
              onClick={() => adjustValue(delta)}
              className="min-h-tap px-3 rounded-sm border border-cream-dark bg-cream/60 text-caption font-semibold text-ink hover:bg-primary-tint hover:border-primary/40 transition-colors duration-150"
            >
              {delta > 0 ? `+${delta}` : delta}
            </button>
          ))}
        </div>
      ) : null}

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

export default FieldAngka;
