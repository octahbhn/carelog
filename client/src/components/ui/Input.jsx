import { useId } from 'react';
import { AlertCircle } from 'lucide-react';

/**
 * Input form standar CareLog: label di atas, teks bantuan opsional, satuan di kanan,
 * serta pesan error yang terhubung melalui aria-describedby.
 */
export function Input({
  id,
  label,
  helperText,
  error,
  satuan,
  rightAction,
  required = false,
  disabled = false,
  className = '',
  inputClassName = '',
  ...props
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
          'flex items-stretch rounded-md border-2 bg-white transition-colors duration-150 overflow-hidden min-h-comfort',
          disabled ? 'bg-cream/60 border-cream-dark text-ink-muted' : '',
          error
            ? 'border-danger focus-within:border-danger'
            : 'border-cream-dark focus-within:border-primary',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        <input
          id={inputId}
          required={required}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className={[
            'w-full bg-transparent px-4 py-3 text-body text-ink placeholder:text-ink-muted focus:outline-none',
            inputClassName,
          ]
            .filter(Boolean)
            .join(' ')}
          {...props}
        />

        {satuan ? (
          <span className="flex items-center px-4 text-body font-semibold text-ink-soft bg-cream/50 border-l border-cream-dark shrink-0">
            {satuan}
          </span>
        ) : null}

        {rightAction ? (
          <div className="flex items-center pr-2 shrink-0">{rightAction}</div>
        ) : null}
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

export default Input;
