/**
 * Merges class names conditionally (lightweight clsx replacement)
 * Usage: cn('base', condition && 'optional', { 'conditional': bool })
 */
export function cn(...args) {
  return args
    .flatMap(arg => {
      if (!arg) return [];
      if (typeof arg === 'string') return [arg];
      if (Array.isArray(arg)) return arg.filter(Boolean);
      if (typeof arg === 'object') {
        return Object.entries(arg)
          .filter(([, v]) => Boolean(v))
          .map(([k]) => k);
      }
      return [];
    })
    .join(' ');
}
