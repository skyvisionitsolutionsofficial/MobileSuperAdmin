import { cn } from '@/utils/classNames.js';

export default function TabBar({ tabs, activeTab, onChange, className }) {
  return (
    <div className={cn('flex border-b border-neutral-200 dark:border-neutral-700', className)} role="tablist">
      {tabs.map(tab => (
        <button
          key={tab.id}
          role="tab"
          aria-selected={activeTab === tab.id}
          aria-controls={`tabpanel-${tab.id}`}
          id={`tab-${tab.id}`}
          onClick={() => onChange?.(tab.id)}
          className={cn(
            'px-5 py-3 text-sm font-medium border-b-2 -mb-px transition-all duration-150 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-primary',
            activeTab === tab.id
              ? 'border-primary text-primary'
              : 'border-transparent text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300'
          )}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
