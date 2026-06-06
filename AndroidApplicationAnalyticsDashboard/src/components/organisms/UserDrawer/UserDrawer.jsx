import { useState } from 'react';
import DrawerOverlay from '@/components/layout/DrawerOverlay/DrawerOverlay.jsx';
import Avatar from '@/components/atoms/Avatar/Avatar.jsx';
import Badge from '@/components/atoms/Badge/Badge.jsx';
import TabBar from '@/components/molecules/TabBar/TabBar.jsx';
import { formatDate, formatTimeAgo, formatTimestamp } from '@/utils/formatDate.js';
import { formatNumber, formatDuration } from '@/utils/formatNumber.js';
import { getActivityByUser, getSessionsByUser } from '@/mocks/data/activity.mock.js';
import { Smartphone, Clock, ChevronDown, ChevronRight, Activity } from '@/utils/icons.jsx';

const INNER_TABS = [
  { id: 'activity', label: 'Activity' },
  { id: 'sessions', label: 'Sessions' },
];

const EVENT_TYPE_COLORS = {
  screen_view:       'bg-blue-100 text-blue-700',
  button_click:      'bg-indigo-100 text-indigo-700',
  purchase:          'bg-green-100 text-green-700',
  login:             'bg-teal-100 text-teal-700',
  logout:            'bg-gray-100 text-gray-600',
  error:             'bg-red-100 text-red-700',
  search:            'bg-amber-100 text-amber-700',
  notification_open: 'bg-purple-100 text-purple-700',
  app_open:          'bg-cyan-100 text-cyan-700',
  app_close:         'bg-slate-100 text-slate-600',
};

function SessionRow({ session }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-neutral-200 dark:border-neutral-700 rounded-lg overflow-hidden">
      <button
        className="w-full flex items-center justify-between p-3 text-sm hover:bg-neutral-50 dark:hover:bg-neutral-700/50 transition-colors"
        onClick={() => setOpen(o => !o)}
        aria-expanded={open}
      >
        <div className="text-left">
          <p className="font-medium text-neutral-900 dark:text-neutral-100 text-xs">{formatDate(session.startTime, 'datetime')}</p>
          <p className="text-xs text-neutral-400 mt-0.5">
            {formatDuration(session.duration)} · {session.eventCount} events
          </p>
        </div>
        {open ? <ChevronDown size={14} className="text-neutral-400" /> : <ChevronRight size={14} className="text-neutral-400" />}
      </button>
      {open && (
        <div className="border-t border-neutral-100 dark:border-neutral-700 px-3 py-2 text-xs text-neutral-500 dark:text-neutral-400 grid grid-cols-2 gap-2 bg-neutral-50/50 dark:bg-neutral-900/30">
          <div><span className="font-medium text-neutral-700 dark:text-neutral-300">Start:</span> {formatTimestamp(session.startTime)}</div>
          <div><span className="font-medium text-neutral-700 dark:text-neutral-300">End:</span> {formatTimestamp(session.endTime)}</div>
          <div><span className="font-medium text-neutral-700 dark:text-neutral-300">Duration:</span> {formatDuration(session.duration)}</div>
          <div><span className="font-medium text-neutral-700 dark:text-neutral-300">Events:</span> {session.eventCount}</div>
        </div>
      )}
    </div>
  );
}

export default function UserDrawer({ isOpen, onClose, user, appId }) {
  const [innerTab, setInnerTab] = useState('activity');
  const [showAll, setShowAll]   = useState(false);

  if (!user) return null;

  const allEvents  = getActivityByUser(appId, user.id);
  const sessions   = getSessionsByUser(appId, user.id);
  const displayed  = showAll ? allEvents : allEvents.slice(0, 20);

  return (
    <DrawerOverlay isOpen={isOpen} onClose={onClose} title="User Activity">
      {/* User Profile */}
      <div className="p-5 border-b border-neutral-200 dark:border-neutral-700">
        <div className="flex items-center gap-4 mb-4">
          <Avatar name={user.name} size="lg" />
          <div className="min-w-0">
            <h3 className="font-display font-semibold text-neutral-900 dark:text-neutral-50 text-base">{user.name}</h3>
            <p className="text-sm text-neutral-500 dark:text-neutral-400 truncate">{user.email}</p>
            <Badge
              variant={user.appVersion ? 'info' : 'inactive'}
              label={`v${user.appVersion}`}
              className="mt-1"
            />
          </div>
        </div>

        {/* Device Info */}
        <div className="flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400 mb-4">
          <Smartphone size={13} />
          <span>{user.deviceModel}</span>
          <span className="text-neutral-300">·</span>
          <span>{user.osVersion}</span>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: 'Total Sessions', value: formatNumber(user.totalSessions) },
            { label: 'Total Events',   value: formatNumber(allEvents.length) },
            { label: 'First Seen',     value: formatDate(user.registrationDate, 'short') },
            { label: 'Last Seen',      value: formatTimeAgo(user.lastActive) },
          ].map(s => (
            <div key={s.label} className="bg-neutral-50 dark:bg-neutral-900/50 rounded-lg p-3">
              <p className="text-xs text-neutral-400 dark:text-neutral-500 mb-0.5">{s.label}</p>
              <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-50">{s.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Inner Tabs */}
      <TabBar tabs={INNER_TABS} activeTab={innerTab} onChange={setInnerTab} className="px-5" />

      {/* Tab Content */}
      <div className="p-5">
        {innerTab === 'activity' && (
          <div className="space-y-2">
            {displayed.length === 0 ? (
              <p className="text-sm text-neutral-400 text-center py-8">No activity found</p>
            ) : displayed.map(event => (
              <div key={event.id} className="flex gap-3 py-2 border-b border-neutral-100 dark:border-neutral-700 last:border-none">
                <div className="mt-0.5">
                  <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium ${EVENT_TYPE_COLORS[event.eventType] || 'bg-gray-100 text-gray-600'}`}>
                    {event.eventType.replace('_', ' ')}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-neutral-800 dark:text-neutral-200 truncate">{event.eventName}</p>
                  <p className="text-xs text-neutral-400 truncate">{event.screenName}</p>
                  <p className="font-mono text-[10px] text-neutral-300 dark:text-neutral-600 mt-0.5">{formatTimestamp(event.timestamp)}</p>
                </div>
              </div>
            ))}
            {!showAll && allEvents.length > 20 && (
              <button
                onClick={() => setShowAll(true)}
                className="w-full text-sm text-primary hover:text-primary-dark font-medium py-2 border border-neutral-200 dark:border-neutral-700 rounded-lg hover:bg-primary-light dark:hover:bg-primary/10 transition-colors mt-2"
              >
                Load more ({allEvents.length - 20} remaining)
              </button>
            )}
          </div>
        )}

        {innerTab === 'sessions' && (
          <div className="space-y-2">
            {sessions.length === 0 ? (
              <p className="text-sm text-neutral-400 text-center py-8">No sessions found</p>
            ) : sessions.map(session => (
              <SessionRow key={session.id} session={session} />
            ))}
          </div>
        )}
      </div>
    </DrawerOverlay>
  );
}
