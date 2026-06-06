import Badge from '@/components/atoms/Badge/Badge.jsx';
import { formatNumber, formatDelta } from '@/utils/formatNumber.js';
import { formatTimeAgo } from '@/utils/formatDate.js';
import { Users, TrendingUp, Clock } from '@/utils/icons.jsx';

export default function AppCard({ app, onClick }) {
  const isActive = app.status === 'active';

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onClick?.(app)}
      onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && onClick?.(app)}
      aria-label={`View details for ${app.name}`}
      className="bg-white dark:bg-neutral-800 rounded-xl shadow-sm border border-neutral-200 dark:border-neutral-700 p-5 hover:shadow-lg transition-all duration-200 cursor-pointer group hover:-translate-y-0.5"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex items-center gap-3 min-w-0">
          {/* App Icon */}
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center text-white text-lg font-display font-bold flex-shrink-0"
            style={{ background: `linear-gradient(135deg, ${app.iconColor}, ${app.iconColor}CC)` }}
            aria-hidden="true"
          >
            {app.name[0]}
          </div>
          <div className="min-w-0">
            <h3 className="font-display font-semibold text-neutral-900 dark:text-neutral-50 text-sm leading-tight truncate group-hover:text-primary transition-colors">
              {app.name}
            </h3>
            <p className="font-mono text-xs text-neutral-400 dark:text-neutral-500 truncate mt-0.5">
              {app.packageName}
            </p>
          </div>
        </div>
        <Badge
          variant={isActive ? 'active' : 'inactive'}
          label={isActive ? 'Active' : 'Inactive'}
          showDot
          className="flex-shrink-0"
        />
      </div>

      {/* Divider */}
      <div className="border-t border-neutral-100 dark:border-neutral-700 mb-4" />

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 mb-3">
        <div className="flex items-center gap-2">
          <Users size={14} className="text-neutral-400 flex-shrink-0" />
          <span className="text-sm font-semibold text-neutral-900 dark:text-neutral-50">
            {formatNumber(app.totalUsers)}
          </span>
          <span className="text-xs text-neutral-400">users</span>
        </div>
        <div className="flex items-center gap-2">
          <TrendingUp size={14} className={`flex-shrink-0 ${app.visitsDelta >= 0 ? 'text-success' : 'text-danger'}`} />
          <span className={`text-sm font-semibold ${app.visitsDelta >= 0 ? 'text-success' : 'text-danger'}`}>
            {formatDelta(app.visitsDelta)}
          </span>
          <span className="text-xs text-neutral-400">today</span>
        </div>
      </div>

      {/* Last Active */}
      <div className="flex items-center gap-1.5 text-xs text-neutral-400">
        <Clock size={12} />
        <span>Last active {formatTimeAgo(app.lastActive)}</span>
      </div>
    </div>
  );
}
