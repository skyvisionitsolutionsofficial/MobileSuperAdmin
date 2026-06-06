import { cn } from '@/utils/classNames.js';

export default function Spinner({ size = 'md', className = '', color = 'text-primary' }) {
  const sizeMap = { sm: 14, md: 20, lg: 32 };
  const px = sizeMap[size] || 20;
  return (
    <svg
      width={px} height={px}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      className={cn('animate-spin', color, className)}
      aria-label="Loading"
      role="status"
    >
      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
    </svg>
  );
}
