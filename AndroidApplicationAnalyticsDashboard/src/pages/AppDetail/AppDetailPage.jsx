import { useState } from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import { MOCK_APPS, getVisitData, getRegistrationData } from '@/mocks/data/apps.mock.js';
import { getUsersByApp, getTopUsers } from '@/mocks/data/users.mock.js';
import { getActivityByApp } from '@/mocks/data/activity.mock.js';
import Badge from '@/components/atoms/Badge/Badge.jsx';
import Avatar from '@/components/atoms/Avatar/Avatar.jsx';
import TabBar from '@/components/molecules/TabBar/TabBar.jsx';
import KPICard from '@/components/molecules/KPICard/KPICard.jsx';
import ChartLine from '@/components/organisms/ChartLine/ChartLine.jsx';
import ChartBar from '@/components/organisms/ChartBar/ChartBar.jsx';
import DataTable from '@/components/organisms/DataTable/DataTable.jsx';
import UserDrawer from '@/components/organisms/UserDrawer/UserDrawer.jsx';
import SearchBar from '@/components/molecules/SearchBar/SearchBar.jsx';
import { formatDate, formatTimeAgo } from '@/utils/formatDate.js';
import { formatNumber, formatDuration, formatPercent } from '@/utils/formatNumber.js';
import { Users, BarChart2, Activity, Zap, Clock, AlertCircle } from '@/utils/icons.jsx';

const TABS = [
  { id: 'overview',  label: 'Overview' },
  { id: 'users',     label: 'Users' },
  { id: 'activity',  label: 'Activity' },
];

const EVENT_TYPE_COLORS = {
  screen_view: 'bg-blue-100 text-blue-700', button_click: 'bg-indigo-100 text-indigo-700',
  purchase: 'bg-green-100 text-green-700', login: 'bg-teal-100 text-teal-700',
  logout: 'bg-gray-100 text-gray-600', error: 'bg-red-100 text-red-700',
  search: 'bg-amber-100 text-amber-700', notification_open: 'bg-purple-100 text-purple-700',
  app_open: 'bg-cyan-100 text-cyan-700', app_close: 'bg-slate-100 text-slate-600',
};

// ─── Overview Tab ───────────────────────────────────────────────
function OverviewTab({ app }) {
  const [range, setRange]   = useState('30d');
  const [period, setPeriod] = useState('daily');
  const visitData = getVisitData(app.id, range);
  const regData   = getRegistrationData(app.id, period);
  const topUsers  = getTopUsers(app.id);

  return (
    <div className="space-y-5">
      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        <KPICard label="Total Users"          value={app.totalUsers}         icon={Users}       delta={app.visitsDelta} deltaLabel="growth" />
        <KPICard label="Today's Visits"       value={app.todayVisits}        icon={BarChart2}   delta={app.visitsDelta} deltaLabel="vs yesterday" />
        <KPICard label="DAU"                  value={app.dau}                icon={Activity} />
        <KPICard label="MAU"                  value={app.mau}                icon={Users} />
        <KPICard label="Avg Session"          value={formatDuration(app.avgSessionDuration)} icon={Clock} />
        <KPICard label="Crash Rate"           value={formatPercent(app.crashRate)} icon={AlertCircle}
          delta={app.crashRate < 1 ? -app.crashRate : app.crashRate} deltaLabel="" />
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-5">
        <ChartLine data={visitData} range={range} onRangeChange={setRange} label="Visits Over Time" />
        <ChartBar  data={regData}  period={period} onPeriodChange={setPeriod} />
      </div>

      {/* Top Users */}
      <div className="bg-white dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 p-5 shadow-sm">
        <h3 className="font-display font-semibold text-neutral-900 dark:text-neutral-50 text-sm mb-4">Top Active Users</h3>
        <div className="space-y-3">
          {topUsers.map((user, i) => (
            <div key={user.id} className="flex items-center gap-3">
              <span className="text-xs font-bold text-neutral-400 w-4 text-center">{i + 1}</span>
              <Avatar name={user.name} size="sm" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100 truncate">{user.name}</p>
                <p className="text-xs text-neutral-400">{formatTimeAgo(user.lastActive)}</p>
              </div>
              <span className="text-xs font-semibold text-primary">{formatNumber(user.totalSessions)} sessions</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Users Tab ───────────────────────────────────────────────────
function UsersTab({ app }) {
  const [search,    setSearch]    = useState('');
  const [selectedUser, setSelectedUser] = useState(null);
  const [drawerOpen,   setDrawerOpen]   = useState(false);

  const allUsers = getUsersByApp(app.id);
  const filtered = allUsers.filter(u =>
    !search ||
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  const columns = [
    {
      key: 'name', label: 'User', sortable: true,
      render: (_, row) => (
        <div className="flex items-center gap-3">
          <Avatar name={row.name} size="sm" />
          <div>
            <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">{row.name}</p>
            <p className="text-xs text-neutral-400">{row.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'registrationDate', label: 'Registered', sortable: true,
      render: v => <span className="text-xs text-neutral-600 dark:text-neutral-400">{formatDate(v, 'short')}</span>,
    },
    {
      key: 'lastActive', label: 'Last Active', sortable: true,
      render: v => <span className="text-xs text-neutral-500">{formatTimeAgo(v)}</span>,
    },
    {
      key: 'totalSessions', label: 'Sessions', sortable: true,
      render: v => <span className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">{formatNumber(v)}</span>,
    },
    {
      key: 'deviceModel', label: 'Device',
      render: v => <span className="font-mono text-xs text-neutral-500">{v}</span>,
    },
    {
      key: 'id', label: '',
      render: (_, row) => (
        <span className="text-xs text-primary font-medium opacity-0 group-hover:opacity-100 transition-opacity">
          View Activity →
        </span>
      ),
    },
  ];

  function handleRowClick(user) {
    setSelectedUser(user);
    setDrawerOpen(true);
  }

  return (
    <>
      <div className="mb-4">
        <SearchBar value={search} onChange={setSearch} placeholder="Search by name or email..." className="max-w-sm" />
      </div>
      <DataTable columns={columns} data={filtered} onRowClick={handleRowClick} />
      <UserDrawer isOpen={drawerOpen} onClose={() => setDrawerOpen(false)} user={selectedUser} appId={app.id} />
    </>
  );
}

// ─── Activity Tab ─────────────────────────────────────────────────
function ActivityTab({ app }) {
  const [eventFilter, setEventFilter] = useState('all');
  const [search,      setSearch]      = useState('');
  const [showCount,   setShowCount]   = useState(30);

  const allEvents = getActivityByApp(app.id);
  const filtered  = allEvents.filter(e =>
    (eventFilter === 'all' || e.eventType === eventFilter) &&
    (!search || e.userName.toLowerCase().includes(search.toLowerCase()))
  );
  const displayed = filtered.slice(0, showCount);

  return (
    <div className="space-y-4">
      {/* Filter Bar */}
      <div className="flex flex-wrap gap-3">
        <SearchBar value={search} onChange={setSearch} placeholder="Filter by user..." className="max-w-xs" />
        <div className="relative">
          <select
            value={eventFilter}
            onChange={e => setEventFilter(e.target.value)}
            aria-label="Filter by event type"
            className="appearance-none pl-3 pr-8 py-2 text-sm rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-50 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
          >
            <option value="all">All Events</option>
            <option value="screen_view">Screen View</option>
            <option value="button_click">Button Click</option>
            <option value="purchase">Purchase</option>
            <option value="login">Login</option>
            <option value="error">Error</option>
            <option value="search">Search</option>
          </select>
        </div>
      </div>

      {/* Activity Feed */}
      <div className="bg-white dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 shadow-sm overflow-hidden">
        {displayed.length === 0 ? (
          <p className="text-center py-12 text-neutral-400 text-sm">No events match your filters.</p>
        ) : (
          <>
            <div className="divide-y divide-neutral-100 dark:divide-neutral-700">
              {displayed.map(event => (
                <div key={event.id} className="flex items-start gap-3 px-4 py-3.5 hover:bg-neutral-50 dark:hover:bg-neutral-700/30 transition-colors">
                  <span className={`mt-0.5 px-2 py-0.5 rounded text-[10px] font-medium flex-shrink-0 ${EVENT_TYPE_COLORS[event.eventType] || 'bg-gray-100 text-gray-600'}`}>
                    {event.eventType.replace('_', ' ')}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-medium text-neutral-900 dark:text-neutral-100">{event.eventName}</span>
                      <span className="text-xs text-neutral-400">on</span>
                      <span className="text-xs font-mono text-neutral-500">{event.screenName}</span>
                    </div>
                    <div className="flex items-center gap-2 mt-0.5">
                      <Avatar name={event.userName} size="xs" />
                      <span className="text-xs text-neutral-500">{event.userName}</span>
                      <span className="text-xs text-neutral-300">·</span>
                      <span className="font-mono text-[10px] text-neutral-400">{formatDate(event.timestamp, 'datetime')}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {showCount < filtered.length && (
              <div className="border-t border-neutral-100 dark:border-neutral-700 p-4">
                <button
                  onClick={() => setShowCount(c => c + 30)}
                  className="w-full text-sm text-primary font-medium hover:text-primary-dark transition-colors"
                >
                  Load more ({filtered.length - showCount} remaining)
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

// ─── App Detail Page ───────────────────────────────────────────────
export default function AppDetailPage() {
  const { appId } = useParams();
  const location  = useLocation();
  const app = MOCK_APPS.find(a => a.id === appId);

  // Determine default tab from URL
  const pathTab = location.pathname.split('/').pop();
  const defaultTab = ['users', 'activity'].includes(pathTab) ? pathTab : 'overview';
  const [activeTab, setActiveTab] = useState(defaultTab);

  if (!app) {
    return (
      <main id="main-content" className="flex-1 flex items-center justify-center p-6">
        <div className="text-center">
          <h2 className="font-display font-bold text-xl text-neutral-900 dark:text-neutral-50 mb-2">App Not Found</h2>
          <Link to="/dashboard" className="text-primary hover:text-primary-dark text-sm">← Back to Dashboard</Link>
        </div>
      </main>
    );
  }

  return (
    <main id="main-content" className="flex-1 p-6 max-w-screen-2xl mx-auto w-full space-y-5">
      {/* App Header */}
      <div className="bg-white dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 shadow-sm p-5">
        <div className="flex items-start gap-4">
          <div
            className="w-16 h-16 rounded-xl flex items-center justify-center text-white text-2xl font-display font-bold flex-shrink-0 shadow-md"
            style={{ background: `linear-gradient(135deg, ${app.iconColor}, ${app.iconColor}CC)` }}
            aria-hidden="true"
          >
            {app.name[0]}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between flex-wrap gap-2">
              <div className="min-w-0">
                <h1 className="font-display font-bold text-xl text-neutral-900 dark:text-neutral-50 truncate">{app.name}</h1>
                <p className="font-mono text-xs text-neutral-400 dark:text-neutral-500 mt-0.5 truncate">{app.packageName}</p>
              </div>
              <Badge variant={app.status === 'active' ? 'active' : 'inactive'} label={app.status === 'active' ? 'Active' : 'Inactive'} showDot className="flex-shrink-0" />
            </div>
            <div className="flex flex-wrap gap-4 mt-3 text-xs text-neutral-500 dark:text-neutral-400">
              <span><span className="font-medium text-neutral-700 dark:text-neutral-300">Version</span> v{app.version}</span>
              <span><span className="font-medium text-neutral-700 dark:text-neutral-300">Registered</span> {formatDate(app.registeredAt, 'short')}</span>
              <span><span className="font-medium text-neutral-700 dark:text-neutral-300">Last Active</span> {formatTimeAgo(app.lastActive)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <TabBar tabs={TABS} activeTab={activeTab} onChange={setActiveTab} />

      {/* Tab content */}
      <div role="tabpanel" id={`tabpanel-${activeTab}`} aria-labelledby={`tab-${activeTab}`}>
        {activeTab === 'overview'  && <OverviewTab  app={app} />}
        {activeTab === 'users'     && <UsersTab     app={app} />}
        {activeTab === 'activity'  && <ActivityTab  app={app} />}
      </div>
    </main>
  );
}
