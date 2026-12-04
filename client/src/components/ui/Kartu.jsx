const KARTU_VARIANTS = {
  default: 'bg-white border border-cream-dark shadow-card',
  info: 'bg-primary-tint border border-primary/20 shadow-card',
  subtle: 'bg-[#FBF8F0] border border-cream-dark',
};

/**
 * Kartu konten CareLog: sudut 16 px, border #E8DFC8, dan shadow lembut agar kontras jelas di atas krem.
 */
export function Kartu({
  children,
  variant = 'default',
  interactive = false,
  onClick,
  className = '',
  ...props
}) {
  const baseClass = [
    'rounded-lg p-5',
    KARTU_VARIANTS[variant] || KARTU_VARIANTS.default,
    interactive || onClick
      ? 'w-full text-left transition-colors duration-150 hover:border-primary hover:bg-primary-tint/25 cursor-pointer'
      : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={baseClass} {...props}>
        {children}
      </button>
    );
  }

  return (
    <div className={baseClass} {...props}>
      {children}
    </div>
  );
}

export default Kartu;
