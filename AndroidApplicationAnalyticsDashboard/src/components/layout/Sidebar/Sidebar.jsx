import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Activity } from '@/utils/icons.jsx';
import { cn } from '@/utils/classNames.js';

const NAV_ITEMS = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/activity',  icon: Activity,         label: 'Activity' },
];

export default function Sidebar({ isOpen, onClose }) {
  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-neutral-900/50 z-30 md:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}
      {/* Sidebar */}
      <aside
        className={cn(
          'fixed left-0 top-14 bottom-0 w-56 bg-white dark:bg-neutral-800 border-r border-neutral-200 dark:border-neutral-700 z-30 transition-all duration-300 flex flex-col py-4',
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0 md:w-14'
        )}
        aria-label="Main navigation"
      >
        <nav className="flex-1 space-y-1 px-2">
          {NAV_ITEMS.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all',
                isActive
                  ? 'bg-primary-light dark:bg-primary/20 text-primary'
                  : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-700'
              )}
            >
              <item.icon size={18} className="flex-shrink-0" />
              <span className={cn(
                'transition-opacity duration-200 whitespace-nowrap',
                isOpen ? 'opacity-100' : 'opacity-0 md:hidden'
              )}>
                {item.label}
              </span>
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
}
