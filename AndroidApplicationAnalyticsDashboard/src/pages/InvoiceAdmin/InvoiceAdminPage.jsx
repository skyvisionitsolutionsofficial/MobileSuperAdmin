import { useState, useEffect } from 'react';
import {
  invGetRegistrationCount,
  invGetAllUsers,
  invGetDashboardData,
  invGetBillCount,
  invGetBillAmount,
} from '@/api/superAdminInv.js';
import { invGetBillDetails } from '@/api/superAdminInv.js';
import KPICard from '@/components/molecules/KPICard/KPICard.jsx';
import DataTable from '@/components/organisms/DataTable/DataTable.jsx';
import Avatar from '@/components/atoms/Avatar/Avatar.jsx';
import Badge from '@/components/atoms/Badge/Badge.jsx';
import InvoiceDrawer from './InvoiceDrawer.jsx';
import {
  Users,
  BarChart2,
  Activity,
  Zap,
  Calendar,
  RefreshCw,
  FileText,
} from '@/utils/icons.jsx';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { formatDate } from '@/utils/formatDate.js';
import { formatNumber } from '@/utils/formatNumber.js';

export default function InvoiceAdminPage() {
  // Date Range State
  const [startDate, setStartDate] = useState('2026-05-01');
  const [endDate, setEndDate]     = useState('2026-05-31');
  const [search, setSearch]       = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  // Loading & Error
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState(null);

  // Live data — all start empty
  const [billCount, setBillCount]           = useState(0);
  const [billAmount, setBillAmount]         = useState(0);
  const [registrationData, setRegistrationData] = useState([]);
  const [usersList, setUsersList]               = useState([]);
  const [activeDashboard, setActiveDashboard]   = useState(null);

  // Drawer state
  const [selectedOperatorId, setSelectedOperatorId]     = useState(null);
  const [selectedOperatorName, setSelectedOperatorName] = useState('');
  const [drawerOpen, setDrawerOpen] = useState(false);

  async function fetchData() {
    setLoading(true);
    setErrorMsg(null);
    try {
      // 1. Bill count (GET)
      const billCountRes = await invGetBillCount().catch(() => null);
      if (billCountRes) {
        const v = billCountRes;
        if (v && Array.isArray(v.data)) {
          setBillCount(v.data.reduce((sum, item) => sum + Number(item.total_bills || 0), 0));
        } else if (v && Array.isArray(v)) {
          setBillCount(v.reduce((sum, item) => sum + Number(item.total_bills || 0), 0));
        } else {
          setBillCount(Number(
            v.total_bills ?? v.bill_count ?? v.count ?? v.data?.total_bills ?? 0
          ));
        }
      }

      // 2. Bill amount (GET)
      const billAmountRes = await invGetBillAmount().catch(() => null);
      if (billAmountRes) {
        const v = billAmountRes;
        if (v && Array.isArray(v.data)) {
          setBillAmount(v.data.reduce((sum, item) => sum + Number(item.total_amount || 0), 0));
        } else if (v && Array.isArray(v)) {
          setBillAmount(v.reduce((sum, item) => sum + Number(item.total_amount || 0), 0));
        } else {
          setBillAmount(Number(
            v.total_amount ?? v.bill_amount ?? v.amount ?? v.data?.total_amount ?? 0
          ));
        }
      }

      // 4. All users / operators (POST) - Fetch first so we can use it for charting if needed
      const usersRes = await invGetAllUsers(startDate, endDate).catch(() => null);
      const usersListRaw = usersRes?.data || usersRes;
      if (Array.isArray(usersListRaw) && usersListRaw.length > 0) {
        setUsersList(usersListRaw.map((u, i) => ({
          id: u.operator_id || u.id || (i + 1),
          name: u.full_name || u.name || u.operator_name || u.username || 'Operator',
          email: u.email || '—',
          phone: u.phone || u.phone_number || '—',
          registeredAt: u.registered_at || u.created_at || u.registration_date || '',
          status: u.status || (u.is_active === 0 ? 'inactive' : 'active'),
          location: u.location || u.country || u.address || u.region || '—',
        })));
      } else {
        setUsersList([]);
      }

      // 3. Registration count chart (POST)
      const regRes = await invGetRegistrationCount(startDate, endDate).catch(() => null);
      const regList = regRes?.data || regRes;
      
      let chartData = [];
      if (Array.isArray(regList) && regList.length > 0 && regList[0].date) {
        // If API actually provides daily breakdown
        chartData = regList.map(item => ({
          date: item.date || item.registration_date || item.created_at || 'N/A',
          count: Number(item.count || item.total_registrations || item.registration_count || 0),
        }));
      } else if (Array.isArray(usersListRaw) && usersListRaw.length > 0) {
        // Build daily breakdown from users list
        const countsByDate = {};
        usersListRaw.forEach(u => {
          const rawDate = u.created_at || u.registered_at || u.registration_date;
          if (rawDate) {
            // Extract YYYY-MM-DD
            const dateOnly = rawDate.split(' ')[0] || rawDate.split('T')[0];
            countsByDate[dateOnly] = (countsByDate[dateOnly] || 0) + 1;
          }
        });
        
        chartData = Object.entries(countsByDate)
          .map(([date, count]) => ({ date, count }))
          .sort((a, b) => a.date.localeCompare(b.date));
      } else if (Array.isArray(regList) && regList.length > 0) {
        // Fallback if no users but we have the total registrations
        chartData = regList.map(item => ({
          date: 'Total',
          count: Number(item.total_registrations || item.count || 0),
        }));
      }
      setRegistrationData(chartData);

      // 5. Dashboard summary (POST)
      const dashRes = await invGetDashboardData(startDate, endDate).catch(() => null);
      const dashData = dashRes?.data || dashRes;
      if (Array.isArray(dashData)) {
        const totalBillsInRange = dashData.reduce((sum, row) => sum + Number(row.total_bills || 0), 0);
        const totalAmountInRange = dashData.reduce((sum, row) => sum + Number(row.total_bill_amount || 0), 0);
        setActiveDashboard({
          active_invoices: totalBillsInRange,
          total_bill_amount: totalAmountInRange,
          total_operators: dashData.length,
          invoices_delta: null,
        });
      } else if (dashData && !Array.isArray(dashData)) {
        setActiveDashboard(dashData);
      }

    } catch (err) {
      console.error('Invoice admin fetch error:', err);
      setErrorMsg('Failed to load data from the Invoice server. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchData();
  }, [startDate, endDate]);

  // Client-side filtering
  const filteredUsers = usersList.filter(user => {
    const matchesSearch =
      !search ||
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase()) ||
      user.phone.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || user.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Table columns
  const columns = [
    {
      key: 'name',
      label: 'Operator / User',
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
      label: 'Phone Number',
      render: v => <span className="font-mono text-xs text-neutral-700 dark:text-neutral-300">{v}</span>,
    },
    {
      key: 'location',
      label: 'Location',
      sortable: true,
      render: v => <span className="text-sm font-medium text-neutral-600 dark:text-neutral-400">{v}</span>,
    },
    {
      key: 'registeredAt',
      label: 'Registration Date',
      sortable: true,
      render: v => <span className="text-xs text-neutral-500 dark:text-neutral-400">{v ? formatDate(v, 'short') : '—'}</span>,
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: v => {
        const variantMap = { active: 'active', inactive: 'inactive', warning: 'warning' };
        return <Badge variant={variantMap[v] || 'info'} label={v?.toUpperCase()} showDot />;
      },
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
          View Bills →
        </button>
      ),
    },
  ];

  return (
    <main id="main-content" className="flex-1 p-6 space-y-6 max-w-screen-2xl mx-auto w-full">

      {/* Title Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-neutral-200 dark:border-neutral-700 pb-5">
        <div>
          <h1 className="font-display font-bold text-2xl text-neutral-900 dark:text-neutral-50 flex items-center gap-2">
            <FileText size={22} className="text-success" />
            Invoice Management Panel
          </h1>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
            Super Admin access: Manage invoices, bill counts, and operator registrations.
          </p>
        </div>

        {/* Date Range Filter */}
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
            onClick={fetchData}
            disabled={loading}
            aria-label="Refresh invoice metrics"
            className="w-8 h-8 rounded-lg flex items-center justify-center border border-neutral-200 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-700 text-neutral-500 transition-colors disabled:opacity-50"
          >
            <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
          </button>
        </div>
      </div>

      {/* Error Message */}
      {errorMsg && (
        <div className="p-3.5 rounded-xl bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-800 text-xs text-red-700 dark:text-red-400 flex items-center gap-2">
          <Zap size={14} className="flex-shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* KPI Stats Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <KPICard
          label="Total Bill Count"
          value={formatNumber(billCount)}
          icon={FileText}
        />
        <KPICard
          label="Total Bill Amount"
          value={`₹${formatNumber(billAmount)}`}
          icon={BarChart2}
        />
        <KPICard
          label="Active Invoices"
          value={loading ? '...' : (activeDashboard?.active_invoices ?? '—')}
          delta={activeDashboard?.invoices_delta}
          deltaLabel="vs yesterday"
          icon={Activity}
        />
        <KPICard
          label="Registered Operators"
          value={loading ? '...' : usersList.length}
          icon={Users}
        />
      </div>

      {/* Chart + Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Registration Chart */}
        <div className="lg:col-span-2 bg-white dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-semibold text-neutral-900 dark:text-neutral-50 text-sm">
              Operator Registration Trends
            </h3>
            <span className="text-xs text-neutral-400 dark:text-neutral-500 font-medium">
              Registrations per day
            </span>
          </div>

          {registrationData.length === 0 && !loading ? (
            <div className="h-56 flex items-center justify-center">
              <p className="text-sm text-neutral-400">No registration data for this period.</p>
            </div>
          ) : (
            <div className="h-56" role="img" aria-label="Invoice registrations chart">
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
                          <p className="font-bold text-success">
                            {payload[0].value} operators registered
                          </p>
                        </div>
                      );
                    }}
                  />
                  <Bar dataKey="count" fill="#0E9F6E" radius={[4, 4, 0, 0]} maxBarSize={32} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        {/* Summary Card */}
        <div className="bg-white dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 p-5 shadow-sm flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="font-display font-semibold text-neutral-900 dark:text-neutral-50 text-sm">
              Invoice Breakdown
            </h3>

            <div className="space-y-3.5 mt-2">
              <div className="flex items-center justify-between border-b border-neutral-100 dark:border-neutral-700 pb-2">
                <span className="text-xs text-neutral-500 dark:text-neutral-400">Total Operators</span>
                <span className="text-xs font-bold text-neutral-800 dark:text-neutral-200">
                  {activeDashboard?.total_operators ?? usersList.length}
                </span>
              </div>
              <div className="flex items-center justify-between border-b border-neutral-100 dark:border-neutral-700 pb-2">
                <span className="text-xs text-neutral-500 dark:text-neutral-400">Total Bills Issued</span>
                <span className="text-xs font-bold text-primary">{formatNumber(billCount)}</span>
              </div>
              <div className="flex items-center justify-between border-b border-neutral-100 dark:border-neutral-700 pb-2">
                <span className="text-xs text-neutral-500 dark:text-neutral-400">Total Bill Amount</span>
                <span className="text-xs font-bold text-success">₹{formatNumber(billAmount)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-neutral-500 dark:text-neutral-400">Total Registrations</span>
                <span className="text-xs font-bold text-neutral-800 dark:text-neutral-200">
                  {registrationData.reduce((s, r) => s + r.count, 0)}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-success/5 dark:bg-success/10 rounded-xl p-3.5 border border-success/10 mt-5">
            <h4 className="text-xs font-bold text-success flex items-center gap-1.5 mb-1">
              <Zap size={14} />
              Invoice Admin Tip
            </h4>
            <p className="text-[11px] text-neutral-500 dark:text-neutral-400 leading-relaxed">
              Click on any operator in the table below to view their detailed invoice bill history.
            </p>
          </div>
        </div>
      </div>

      {/* Operators Table */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <h3 className="font-display font-semibold text-neutral-900 dark:text-neutral-50 text-base flex-1">
            Registered Operators
          </h3>

          <div className="flex items-center gap-3 w-full sm:w-auto flex-wrap">
            <div className="relative w-full sm:w-64">
              <input
                type="text"
                placeholder="Search name, email, or phone..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full pl-3 pr-4 py-2 text-xs rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-50 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all"
              />
            </div>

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

      {/* Invoice Bill Drawer */}
      <InvoiceDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        operatorId={selectedOperatorId}
        operatorName={selectedOperatorName}
      />

    </main>
  );
}
