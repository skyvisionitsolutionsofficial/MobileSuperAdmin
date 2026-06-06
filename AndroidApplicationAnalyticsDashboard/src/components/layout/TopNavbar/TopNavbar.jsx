import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext.jsx';
import { useTheme } from '@/context/ThemeContext.jsx';
import Avatar from '@/components/atoms/Avatar/Avatar.jsx';
import { Bell, Sun, Moon, LogOut, ChevronDown, Menu } from '@/utils/icons.jsx';

export default function TopNavbar({ onMenuClick }) {
  const { user, logout }  = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate          = useNavigate();
  const location          = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  // Build breadcrumb from path
  const crumbs = buildBreadcrumbs(location.pathname);

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <nav className="h-14 bg-white dark:bg-neutral-800 border-b border-neutral-200 dark:border-neutral-700 shadow-sm flex items-center px-4 gap-4 sticky top-0 z-40">
      {/* Hamburger */}
      <button
        onClick={onMenuClick}
        aria-label="Toggle sidebar"
        className="w-8 h-8 rounded-lg flex items-center justify-center text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors"
      >
        <Menu size={18} />
      </button>

      {/* Logo */}
      <Link to="/dashboard" className="flex items-center gap-2 flex-shrink-0">
        <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center">
          <span className="text-white text-xs font-display font-bold">A</span>
        </div>
        <span className="font-display font-bold text-neutral-900 dark:text-neutral-50 text-sm hidden sm:block">AppSight</span>
      </Link>

      {/* Breadcrumb */}
      <div className="flex items-center gap-1 text-sm text-neutral-500 dark:text-neutral-400 min-w-0 flex-1">
        {crumbs.map((crumb, i) => (
          <span key={i} className="flex items-center gap-1 min-w-0">
            {i > 0 && <span className="text-neutral-300 dark:text-neutral-600 flex-shrink-0">›</span>}
            {crumb.to ? (
              <Link to={crumb.to} className="hover:text-primary transition-colors truncate">{crumb.label}</Link>
            ) : (
              <span className="text-neutral-900 dark:text-neutral-100 font-medium truncate">{crumb.label}</span>
            )}
          </span>
        ))}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 flex-shrink-0">
        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          className="w-8 h-8 rounded-lg flex items-center justify-center text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors"
        >
          {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
        </button>

        {/* Notification bell */}
        <button
          aria-label="Notifications (3 unread)"
          className="w-8 h-8 rounded-lg flex items-center justify-center text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors relative"
        >
          <Bell size={16} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-danger rounded-full" aria-hidden="true" />
        </button>

        {/* User menu */}
        <div className="relative">
          <button
            onClick={() => setMenuOpen(o => !o)}
            aria-haspopup="true"
            aria-expanded={menuOpen}
            className="flex items-center gap-2 pl-2 pr-1 py-1 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors"
          >
            <Avatar name={user?.name} size="xs" />
            <span className="text-sm font-medium text-neutral-700 dark:text-neutral-200 hidden sm:block max-w-[100px] truncate">
              {user?.name?.split(' ')[0]}
            </span>
            <ChevronDown size={14} className="text-neutral-400" />
          </button>

          {menuOpen && (
            <div className="absolute right-0 top-full mt-1.5 w-52 bg-white dark:bg-neutral-800 rounded-xl shadow-xl border border-neutral-200 dark:border-neutral-700 py-1.5 z-50 animate-slide-up">
              <div className="px-3 py-2 border-b border-neutral-100 dark:border-neutral-700">
                <p className="text-xs font-semibold text-neutral-900 dark:text-neutral-100">{user?.name}</p>
                <p className="text-xs text-neutral-400 truncate">{user?.email}</p>
              </div>
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-danger hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
              >
                <LogOut size={14} />
                Sign out
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Close menu on outside click */}
      {menuOpen && (
        <div className="fixed inset-0 z-40" onClick={() => setMenuOpen(false)} aria-hidden="true" />
      )}
    </nav>
  );
}

function buildBreadcrumbs(pathname) {
  if (pathname === '/dashboard') return [{ label: 'Dashboard' }];
  const appMatch = pathname.match(/^\/app\/([^/]+)(\/(.+))?$/);
  if (appMatch) {
    const crumbs = [
      { label: 'Dashboard', to: '/dashboard' },
      { label: 'App Detail' },
    ];
    const tab = appMatch[3];
    if (tab) crumbs.push({ label: tab.charAt(0).toUpperCase() + tab.slice(1) });
    return crumbs;
  }
  return [{ label: 'AppSight' }];
}
