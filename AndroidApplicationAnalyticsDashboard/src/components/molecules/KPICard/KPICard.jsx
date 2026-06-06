import { formatNumber, formatDelta } from '@/utils/formatNumber.js';
import { TrendingUp, TrendingDown } from '@/utils/icons.jsx';
import { cn } from '@/utils/classNames.js';

export default function KPICard({ label, value, delta, deltaLabel, icon: Icon, className }) {
  const isPositive = delta == null ? null : delta >= 0;
  const displayValue = typeof value === 'number' ? formatNumber(value) : value;
  const valueStr = String(displayValue);

  // Dynamically adjust font size to prevent overflow on narrow/mobile screens
  let fontSizeClass = 'text-2xl';
  if (typeof value === 'string') {
    if (valueStr.length > 12) {
      fontSizeClass = 'text-base';
    } else if (valueStr.length > 8) {
      fontSizeClass = 'text-lg';
    } else {
      fontSizeClass = 'text-xl';
    }
  } else if (valueStr.length > 8) {
    fontSizeClass = 'text-xl';
  }

  return (
    <div className={cn(
      'bg-white dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 p-5 shadow-sm',
      'hover:shadow-card transition-shadow min-w-0',
      className
    )}>
      <div className="flex items-start justify-between mb-3 gap-2">
        <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider truncate" title={label}>{label}</p>
        {Icon && (
          <div className="w-8 h-8 rounded-lg bg-primary-light dark:bg-primary/20 flex items-center justify-center text-primary flex-shrink-0">
            <Icon size={16} />
          </div>
        )}
      </div>
      <p 
        className={cn(
          "font-display font-bold text-neutral-900 dark:text-neutral-50 mb-1 truncate",
          fontSizeClass
        )}
        title={valueStr}
      >
        {displayValue}
      </p>
      {delta != null && (
        <div className={cn('flex items-center gap-1 text-xs font-medium flex-wrap', isPositive ? 'text-success' : 'text-danger')}>
          {isPositive ? <TrendingUp size={12} className="flex-shrink-0" /> : <TrendingDown size={12} className="flex-shrink-0" />}
          <span>{formatDelta(delta)}</span>
          {deltaLabel && <span className="text-neutral-400 font-normal truncate max-w-full" title={deltaLabel}>{deltaLabel}</span>}
        </div>
      )}
    </div>
  );
}
