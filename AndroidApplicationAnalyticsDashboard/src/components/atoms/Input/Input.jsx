import { cn } from '@/utils/classNames.js';

export default function Input({
  label,
  id,
  error,
  helperText,
  iconLeft,
  iconRight,
  className,
  ...rest
}) {
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={id} className="block text-sm font-medium text-neutral-700 dark:text-neutral-200 mb-1.5">
          {label}
        </label>
      )}
      <div className="relative">
        {iconLeft && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none">
            {iconLeft}
          </div>
        )}
        <input
          id={id}
          aria-describedby={error ? `${id}-error` : helperText ? `${id}-helper` : undefined}
          aria-invalid={!!error}
          className={cn(
            'w-full rounded-lg border bg-white dark:bg-neutral-800 text-sm text-neutral-900 dark:text-neutral-50',
            'px-3 py-2.5 transition-all duration-150',
            'placeholder:text-neutral-400',
            'focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary',
            iconLeft  && 'pl-10',
            iconRight && 'pr-10',
            error
              ? 'border-danger focus:ring-danger/30 focus:border-danger'
              : 'border-neutral-200 dark:border-neutral-700',
            className
          )}
          {...rest}
        />
        {iconRight && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400">
            {iconRight}
          </div>
        )}
      </div>
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs text-danger">{error}</p>
      )}
      {!error && helperText && (
        <p id={`${id}-helper`} className="mt-1.5 text-xs text-neutral-400">{helperText}</p>
      )}
    </div>
  );
}
