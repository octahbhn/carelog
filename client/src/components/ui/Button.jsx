const VARIANT_CLASSES = {
  primary: 'bg-primary text-white hover:bg-primary-dark border-2 border-transparent',
  secondary: 'bg-primary-tint text-primary hover:bg-[#d1e5f2] border-2 border-transparent',
  outline: 'bg-white text-primary border-2 border-primary hover:bg-primary-tint/50',
  danger: 'bg-danger text-white hover:bg-[#992525] border-2 border-transparent',
  disabled: 'bg-cream-dark text-ink-muted border-2 border-transparent cursor-not-allowed',
};

const SIZE_CLASSES = {
  md: 'min-h-comfort px-6 py-3 text-body',
  compact: 'min-h-tap px-4 py-2 text-caption',
};

/**
 * Tombol utama CareLog dengan target sentuh >= 48-56 px dan teks kata kerja yang jelas.
 */
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  disabled = false,
  loading = false,
  type = 'button',
  icon: Icon = null,
  className = '',
  onClick,
  ...props
}) {
  const isInactive = disabled || loading || variant === 'disabled';
  const resolvedVariant = isInactive ? 'disabled' : variant;
  const variantClass = VARIANT_CLASSES[resolvedVariant] || VARIANT_CLASSES.primary;
  const sizeClass = SIZE_CLASSES[size] || SIZE_CLASSES.md;

  return (
    <button
      type={type}
      disabled={isInactive}
      aria-disabled={isInactive}
      onClick={isInactive ? undefined : onClick}
      className={[
        'inline-flex items-center justify-center gap-2.5 rounded-md font-semibold transition-all duration-150 ease-in-out select-none',
        !isInactive ? 'active:scale-[0.98]' : '',
        fullWidth ? 'w-full' : '',
        sizeClass,
        variantClass,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {loading ? (
        <span
          aria-hidden="true"
          className="w-5 h-5 rounded-full border-2 border-current border-t-transparent animate-spin"
        />
      ) : Icon ? (
        <Icon className="w-5 h-5 shrink-0" strokeWidth={2.25} aria-hidden="true" />
      ) : null}
      <span>{children}</span>
    </button>
  );
}

export default Button;
