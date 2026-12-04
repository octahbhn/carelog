import { Check } from 'lucide-react';

/**
 * Stepper form bertahap terinspirasi dari Konfirmasi Data Warga.png & Form Pemeriksaan Dinamis.png:
 * menampilkan teks eksplisit "Langkah n dari N" beserta bar langkah visual.
 */
export function Stepper({ steps = [], currentStep = 1, className = '' }) {
  const total = steps.length;

  return (
    <div className={`flex flex-col gap-3 ${className}`}>
      <div className="flex items-center justify-between">
        <p className="text-body font-semibold text-primary">
          Langkah {currentStep} dari {total}
        </p>
      </div>

      <ol className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {steps.map((label, index) => {
          const stepNumber = index + 1;
          const isCompleted = stepNumber < currentStep;
          const isActive = stepNumber === currentStep;

          return (
            <li
              key={label}
              aria-current={isActive ? 'step' : undefined}
              className={[
                'rounded-md border p-4 flex items-center gap-3.5 transition-colors duration-150',
                isActive
                  ? 'bg-primary border-primary text-white shadow-card'
                  : isCompleted
                    ? 'bg-primary-tint border-primary/25 text-primary'
                    : 'bg-white border-cream-dark text-ink-soft',
              ].join(' ')}
            >
              <span
                className={[
                  'w-9 h-9 rounded-full flex items-center justify-center font-bold text-caption shrink-0',
                  isActive
                    ? 'bg-white text-primary'
                    : isCompleted
                      ? 'bg-success text-white'
                      : 'bg-cream text-ink-soft border border-cream-dark',
                ].join(' ')}
              >
                {isCompleted ? (
                  <Check className="w-5 h-5" strokeWidth={2.75} aria-hidden="true" />
                ) : (
                  stepNumber
                )}
              </span>

              <div className="min-w-0">
                <p
                  className={[
                    'text-caption font-semibold uppercase tracking-wide',
                    isActive ? 'text-primary-tint' : 'text-ink-soft',
                  ].join(' ')}
                >
                  {isActive
                    ? `Langkah ${stepNumber} dari ${total}`
                    : isCompleted
                      ? `Tahap ${stepNumber} • Selesai`
                      : `Langkah ${stepNumber}`}
                </p>
                <p
                  className={[
                    'text-body font-semibold truncate',
                    isActive ? 'text-white' : 'text-ink',
                  ].join(' ')}
                >
                  {stepNumber}. {label}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export default Stepper;
