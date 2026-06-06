import { cn } from '@/utils/classNames.js';

export default function Skeleton({ width = 'w-full', height = 'h-4', rounded = 'rounded', className }) {
  return (
    <div
      className={cn('animate-pulse-soft bg-neutral-200 dark:bg-neutral-700', width, height, rounded, className)}
      aria-hidden="true"
    />
  );
}
