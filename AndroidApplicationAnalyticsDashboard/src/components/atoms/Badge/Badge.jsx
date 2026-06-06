import { cn } from '@/utils/classNames.js';

const variants = {
  active:   'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  inactive: 'bg-neutral-100 text-neutral-500 dark:bg-neutral-700 dark:text-neutral-400',
  warning:  'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
  error:    'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400',
  info:     'bg-primary-light text-primary dark:bg-primary/20 dark:text-blue-400',
};

const dots = {
  active:   'bg-green-500',
  inactive: 'bg-neutral-400',
  warning:  'bg-amber-500',
  error:    'bg-danger',
  info:     'bg-primary',
};

export default function Badge({ variant = 'info', label, showDot = false, className }) {
  return (
    <span className={cn('inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-xs font-medium', variants[variant], className)}>
      {showDot && <span className={cn('w-1.5 h-1.5 rounded-full', dots[variant])} />}
      {label}
    </span>
  );
}
