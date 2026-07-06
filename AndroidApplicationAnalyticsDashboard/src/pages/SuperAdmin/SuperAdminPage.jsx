import { useState, useEffect } from 'react';
import { 
  getCollectionSum, 
  getContactCount, 
  getRegistrationCount, 
  getAllUsers, 
  getDashboardData 
} from '@/api/dailyCollection.js';
import KPICard from '@/components/molecules/KPICard/KPICard.jsx';
import DataTable from '@/components/organisms/DataTable/DataTable.jsx';
import Avatar from '@/components/atoms/Avatar/Avatar.jsx';
import Badge from '@/components/atoms/Badge/Badge.jsx';
import OperatorDrawer from './OperatorDrawer.jsx';
import { 
  Users, 
  BarChart2, 
  Activity, 
  Zap, 
  Clock, 
  Calendar, 
  Filter, 
  RefreshCw 
} from '@/utils/icons.jsx';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { formatDate } from '@/utils/formatDate.js';
import { formatNumber } from '@/utils/formatNumber.js';



export default function SuperAdminPage() {
  // Calendar Date State variables
  const [startDate, setStartDate] = useState('2026-05-01');
  const [endDate, setEndDate]     = useState('2026-05-31');
  const [search, setSearch]       = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  // API Loading & Error metrics
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState(null);

  // Payload stats — start empty, filled by live API
  const [collectionSum, setCollectionSum] = useState(0);
  const [contactCount, setContactCount]   = useState(0);
  const [registrationData, setRegistrationData] = useState([]);
  const [usersList, setUsersList]               = useState([]);
  const [activeDashboard, setActiveDashboard]   = useState(null);

  // Selection for operator detail drawer
  const [selectedOperatorId, setSelectedOperatorId] = useState(null);
  const [selectedOperatorName, setSelectedOperatorName] = useState('');
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Load all dashboard metrics
  async function fetchDashboardMetrics() {
    setLoading(true);
    setErrorMsg(null);
    try {
      /**
       * 1. COLLECTION SUM
       * Response: { success, data: [{ operator_id, full_name, total_collection_amount }] }
       * We sum total_collection_amount across all operators.
       */
      const sumRes = await getCollectionSum().catch(() => null);
      const sumList = sumRes?.data ?? (Array.isArray(sumRes) ? sumRes : []);
      if (Array.isArray(sumList)) {
        const total = sumList.reduce(
          (acc, row) => acc + Number(row.total_collection_amount || 0), 0
        );
        setCollectionSum(total);
      }

      /**
       * 2. CONTACT COUNT
       * Response: { success, data: [{ operator_id, full_name, total_contacts }] }
       * We sum total_contacts across all operators.
       */
      const countRes = await getContactCount().catch(() => null);
      const countList = countRes?.data ?? (Array.isArray(countRes) ? countRes : []);
      if (Array.isArray(countList)) {
        const total = countList.reduce(
          (acc, row) => acc + Number(row.total_contacts || 0), 0
        );
        setContactCount(total);
      }

      /**
       * 3. REGISTRATION COUNT
       * Response: { success, data: [{ total_registrations: 19 }] }
       * This is a single aggregate count — NOT a date series.
       * We store it for display and generate a simple chart entry.
       */
      const regRes = await getRegistrationCount(startDate, endDate).catch(() => null);
      const regList = regRes?.data ?? (Array.isArray(regRes) ? regRes : []);
      if (Array.isArray(regList) && regList.length > 0) {
        const totalReg = Number(regList[0]?.total_registrations || 0);
        // Show as a single bar for the selected period
        setRegistrationData([
          { date: `${startDate} → ${endDate}`, count: totalReg }
        ]);
      } else {
        setRegistrationData([]);
      }

      /**
       * 4. DASHBOARD (main table source) & ALL USERS (for country mapping)
       * Response: { success, data: [{ id, full_name, email, phone_number,
       *             subscription_name, subscription_status, created_at,
       *             total_contacts, total_collection_amount }] }
       * This is the richest endpoint — use it as the operators table.
       */
      const usersRes = await getAllUsers(startDate, endDate).catch(() => null);
      const usersListRaw = usersRes?.data ?? (Array.isArray(usersRes) ? usersRes : []);
      const countryMap = {};
      if (Array.isArray(usersListRaw)) {
        usersListRaw.forEach((u) => {
          if (u.id) {
            countryMap[u.id] = u.country;
          }
        });
      }

      const dashRes = await getDashboardData(startDate, endDate).catch(() => null);
      const dashList = dashRes?.data ?? (Array.isArray(dashRes) ? dashRes : []);
      if (Array.isArray(dashList) && dashList.length > 0) {
        setUsersList(dashList.map((u) => ({
          id: u.id,
          name: u.full_name || '—',
          email: u.email || '—',
          phone: u.phone_number || '—',
          country: countryMap[u.id] || u.country || '—',
          registeredAt: u.created_at || '',
          status: u.subscription_status || (u.is_active === 1 ? 'active' : 'active'),
          location: u.subscription_name || '—',
          totalContacts: Number(u.total_contacts || 0),
          totalCollection: Number(u.total_collection_amount || 0),
        })));
        setActiveDashboard(dashList);
      } else {
        // Fallback: use all-users if dashboard returns empty
        if (Array.isArray(usersListRaw) && usersListRaw.length > 0) {
          setUsersList(usersListRaw.map((u) => ({
            id: u.id,
            name: u.full_name || '—',
            email: u.email || '—',
            phone: u.phone_number || '—',
            country: u.country || '—',
            registeredAt: u.created_at || '',
            status: u.is_active === 1 ? 'active' : 'inactive',
            location: u.country || '—',
            totalContacts: 0,
            totalCollection: 0,
          })));
        } else {
          setUsersList([]);
        }
      }

    } catch (err) {
      console.error('Error fetching dashboard payload:', err);
      setErrorMsg('Failed to load data from the server. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  }

  // Trigger loading when dates change
  useEffect(() => {
    fetchDashboardMetrics();
  }, [startDate, endDate]);

  // Filtering users list
  const filteredUsers = usersList.filter(user => {
    const matchesSearch = 
      !search || 
      user.name.toLowerCase().includes(search.toLowerCase()) || 
      user.email.toLowerCase().includes(search.toLowerCase()) ||
      user.phone.toLowerCase().includes(search.toLowerCase()) ||
      (user.country && user.country.toLowerCase().includes(search.toLowerCase()));

    const matchesStatus = statusFilter === 'all' || user.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Columns definition for DataTable
  const columns = [
    {
      key: 'name',
      label: 'Operator',
      sortable: true,
      render: (_, row) => (
        <div className="flex items-center gap-3">
          <Avatar name={row.name} size="sm" />
          <div>
            <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">{row.name}</p>
            <p className="text-xs text-neutral-400 dark:text-neutral-500">{row.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'phone',
      label: 'Phone',
      render: v => <span className="font-mono text-xs text-neutral-700 dark:text-neutral-300">{v}</span>,
    },
    {
      key: 'country',
      label: 'Country',
      sortable: true,
      render: v => <span className="text-sm font-medium text-neutral-600 dark:text-neutral-400">{v || '—'}</span>,
    },
    {
      key: 'totalContacts',
      label: 'Contacts Made',
      sortable: true,
      render: v => <span className="text-sm font-semibold text-neutral-700 dark:text-neutral-300">{v ?? 0}</span>,
    },
    {
      key: 'totalCollection',
      label: 'Collection (₹)',
      sortable: true,
      render: v => (
        <span className="text-sm font-bold text-success">₹{formatNumber(v ?? 0)}</span>
      ),
    },
    {
      key: 'registeredAt',
      label: 'Joined',
      sortable: true,
      render: v => <span className="text-xs text-neutral-500 dark:text-neutral-400">{v ? formatDate(v, 'short') : '—'}</span>,
    },
    {
      key: 'id',
      label: 'Actions',
      render: (_, row) => (
        <button
          onClick={(e) => {
            e.stopPropagation();
            setSelectedOperatorId(row.id);
            setSelectedOperatorName(row.name);
            setDrawerOpen(true);
          }}
          className="text-xs font-semibold text-primary hover:text-primary-dark transition-colors px-2 py-1.5 rounded-lg hover:bg-primary/10"
        >
          View Collections →
        </button>
      ),
    },
  ];


  return (
    <main id="main-content" className="flex-1 p-6 space-y-6 max-w-screen-2xl mx-auto w-full">
      
      {/* Title Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-neutral-200 dark:border-neutral-700 pb-5">
        <div>
          <h1 className="font-display font-bold text-2xl text-neutral-900 dark:text-neutral-50">
            Daily Collection Invoice Panel
          </h1>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
            Super Admin access: Manage collections, registrations, and communications history.
          </p>
        </div>

        {/* Date Filters Form */}
        <div className="flex items-center gap-3 bg-white dark:bg-neutral-800 p-2.5 rounded-xl border border-neutral-200 dark:border-neutral-700 shadow-sm flex-wrap">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-neutral-500 dark:text-neutral-400">
            <Calendar size={14} />
            <span>Range:</span>
          </div>
          <input 
            type="date" 
            value={startDate} 
            onChange={(e) => setStartDate(e.target.value)}
            className="text-xs px-2.5 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-600 bg-neutral-50 dark:bg-neutral-700 text-neutral-900 dark:text-neutral-50 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
          />
          <span className="text-neutral-400 text-xs">to</span>
          <input 
            type="date" 
            value={endDate} 
            onChange={(e) => setEndDate(e.target.value)}
            className="text-xs px-2.5 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-600 bg-neutral-50 dark:bg-neutral-700 text-neutral-900 dark:text-neutral-50 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
          />
          <button 
            onClick={fetchDashboardMetrics}
            disabled={loading}
            aria-label="Refresh metrics"
            className="w-8 h-8 rounded-lg flex items-center justify-center border border-neutral-200 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-700 text-neutral-500 transition-colors disabled:opacity-50"
          >
            <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
          </button>
        </div>
      </div>

      {/* Info notification */}
      {errorMsg && (
        <div className="p-3.5 rounded-xl bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-800 text-xs text-blue-700 dark:text-blue-400 flex items-center gap-2">
          <Zap size={14} className="flex-shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* KPI Stats Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <KPICard 
          label="Total Collection (₹)" 
          value={`₹${formatNumber(collectionSum)}`} 
          icon={BarChart2} 
        />
        <KPICard 
          label="Total Contacts Made" 
          value={formatNumber(contactCount)} 
          icon={Users} 
        />
        <KPICard 
          label="Total Registrations" 
          value={loading ? '...' : formatNumber(registrationData.reduce((s, r) => s + r.count, 0))}
          icon={Activity} 
        />
        <KPICard 
          label="Total Operators" 
          value={loading ? '...' : usersList.length} 
          icon={Zap} 
        />
      </div>

      {/* Graph Area & Mini Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Registration Chart Card */}
        <div className="lg:col-span-2 bg-white dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-semibold text-neutral-900 dark:text-neutral-50 text-sm">
              Operator Sign-up Trends
            </h3>
            <span className="text-xs text-neutral-400 dark:text-neutral-500 font-medium">
              Registered users count
            </span>
          </div>

          <div className="h-56" role="img" aria-label="Sign-ups chart">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={registrationData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(156,163,175,0.15)" vertical={false} />
                <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                <Tooltip 
                  content={({ active, payload, label }) => {
                    if (!active || !payload?.length) return null;
                    return (
                      <div className="bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-xl p-2.5 shadow-xl text-xs">
                        <p className="text-neutral-400 font-medium mb-1">{label}</p>
                        <p className="font-bold text-primary">
                          {payload[0].value} operators registered
                        </p>
                      </div>
                    );
                  }} 
                />
                <Bar dataKey="count" fill="#1A56DB" radius={[4, 4, 0, 0]} maxBarSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Aggregate Info Summary Card */}
        <div className="bg-white dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 p-5 shadow-sm flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="font-display font-semibold text-neutral-900 dark:text-neutral-50 text-sm">
              Collections Breakdown
            </h3>
            
            <div className="space-y-3.5 mt-2">
              <div className="flex items-center justify-between border-b border-neutral-100 dark:border-neutral-700 pb-2">
                <span className="text-xs text-neutral-500 dark:text-neutral-400">Total Operators</span>
                <span className="text-xs font-bold text-neutral-800 dark:text-neutral-200">
                  {activeDashboard?.total_operators ?? usersList.length}
                </span>
              </div>
              <div className="flex items-center justify-between border-b border-neutral-100 dark:border-neutral-700 pb-2">
                <span className="text-xs text-neutral-500 dark:text-neutral-400">Total Registrations</span>
                <span className="text-xs font-bold text-primary">
                  {activeDashboard?.total_registrations ?? registrationData.reduce((s, r) => s + r.count, 0)}
                </span>
              </div>
              <div className="flex items-center justify-between border-b border-neutral-100 dark:border-neutral-700 pb-2">
                <span className="text-xs text-neutral-500 dark:text-neutral-400">Total Contacts Made</span>
                <span className="text-xs font-bold text-success">{contactCount}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-neutral-500 dark:text-neutral-400">Total Collection Sum</span>
                <span className="text-xs font-bold text-neutral-800 dark:text-neutral-200">
                  ₹{formatNumber(collectionSum)}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-primary/5 dark:bg-primary/10 rounded-xl p-3.5 border border-primary/10 mt-5">
            <h4 className="text-xs font-bold text-primary flex items-center gap-1.5 mb-1">
              <Zap size={14} />
              Super Admin Tip
            </h4>
            <p className="text-[11px] text-neutral-500 dark:text-neutral-400 leading-relaxed">
              Click on any operator listed in the data table below to slide out their detailed receipt logs and contact history timeline.
            </p>
          </div>
        </div>

      </div>

      {/* Operators / Users Section */}
      <div className="space-y-4">
        
        {/* Table Filter Toolbar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <h3 className="font-display font-semibold text-neutral-900 dark:text-neutral-50 text-base flex-1">
            Registered Users / Operators
          </h3>

          <div className="flex items-center gap-3 w-full sm:w-auto flex-wrap">
            
            {/* Search Input */}
            <div className="relative w-full sm:w-64">
              <input
                type="text"
                placeholder="Search name, email, or phone..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full pl-3 pr-4 py-2 text-xs rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-50 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all"
              />
            </div>

            {/* Status Dropdown */}
            <div className="relative w-full sm:w-auto">
              <select
                value={statusFilter}
                onChange={e => setStatusFilter(e.target.value)}
                aria-label="Filter operators by status"
                className="w-full sm:w-auto appearance-none pl-3 pr-8 py-2 text-xs rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-50 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all"
              >
                <option value="all">All Statuses</option>
                <option value="active">Active Only</option>
                <option value="warning">Warning Only</option>
                <option value="inactive">Inactive Only</option>
              </select>
            </div>

          </div>
        </div>

        {/* Data Table */}
        <DataTable 
          columns={columns} 
          data={filteredUsers} 
          isLoading={loading}
          onRowClick={(row) => {
            setSelectedOperatorId(row.id);
            setSelectedOperatorName(row.name);
            setDrawerOpen(true);
          }}
        />

      </div>

      {/* Operator Detailed Slider Drawer */}
      <OperatorDrawer 
        isOpen={drawerOpen} 
        onClose={() => setDrawerOpen(false)} 
        operatorId={selectedOperatorId} 
        operatorName={selectedOperatorName} 
      />

    </main>
  );
}
