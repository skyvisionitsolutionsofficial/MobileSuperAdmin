import { getInitials, getAvatarColor } from '@/utils/getInitials.js';
import { cn } from '@/utils/classNames.js';

const sizeMap = {
  xs: 'w-6 h-6 text-xs',
  sm: 'w-8 h-8 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-14 h-14 text-base',
};

export default function Avatar({ src, name, size = 'md', className }) {
  const sizeClass = sizeMap[size];
  const colorClass = getAvatarColor(name);

  if (src) {
    return (
      <img
        src={src}
        alt={name || 'User avatar'}
        className={cn('rounded-full object-cover flex-shrink-0', sizeClass, className)}
      />
    );
  }

  return (
    <div
      className={cn('rounded-full flex items-center justify-center flex-shrink-0 font-display font-semibold text-white', sizeClass, colorClass, className)}
      aria-label={name || 'User'}
      role="img"
    >
      {getInitials(name)}
    </div>
  );
}
