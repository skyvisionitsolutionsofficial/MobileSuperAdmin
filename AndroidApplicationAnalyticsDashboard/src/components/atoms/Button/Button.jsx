import { LoaderCircle } from '@/utils/icons.jsx';
import { cn } from '@/utils/classNames.js';

const variantClasses = {
  primary:   'bg-primary text-white hover:bg-primary-dark active:scale-95 shadow-sm',
  secondary: 'bg-white text-neutral-700 border border-neutral-200 hover:bg-neutral-100 active:scale-95',
  ghost:     'text-neutral-600 hover:bg-neutral-100 active:scale-95',
  danger:    'bg-danger text-white hover:bg-red-600 active:scale-95',
};

const sizeClasses = {
  sm: 'text-xs px-3 py-1.5 gap-1.5',
  md: 'text-sm px-4 py-2   gap-2',
  lg: 'text-sm px-6 py-2.5 gap-2',
};

export default function Button({
  variant = 'primary',
  size    = 'md',
  loading = false,
  disabled = false,
  children,
  className,
  onClick,
  type = 'button',
  fullWidth = false,
  ...rest
}) {
  const isDisabled = disabled || loading;

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={isDisabled}
      aria-busy={loading}
      className={cn(
        'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2',
        variantClasses[variant],
        sizeClasses[size],
        fullWidth && 'w-full',
        isDisabled && 'opacity-50 cursor-not-allowed pointer-events-none',
        className
      )}
      {...rest}
    >
      {loading && <LoaderCircle size={14} />}
      {children}
    </button>
  );
}
