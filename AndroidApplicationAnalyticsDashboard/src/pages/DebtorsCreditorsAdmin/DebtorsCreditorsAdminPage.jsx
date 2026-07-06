import { useState, useEffect } from 'react';
import { getDebtorsCreditorsData } from '@/api/debtorsCreditors.js';
import KPICard from '@/components/molecules/KPICard/KPICard.jsx';
import DataTable from '@/components/organisms/DataTable/DataTable.jsx';
import Avatar from '@/components/atoms/Avatar/Avatar.jsx';
import DebtorsCreditorsDrawer from './DebtorsCreditorsDrawer.jsx';
import { 
  Users, 
  BarChart2, 
  Activity, 
  Zap,
  RefreshCw 
} from '@/utils/icons.jsx';
import { formatDate } from '@/utils/formatDate.js';
import { formatNumber } from '@/utils/formatNumber.js';

export default function DebtorsCreditorsAdminPage() {
  const [search, setSearch]       = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  // API Loading & Error metrics
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState(null);

  const [totalRegistrations, setTotalRegistrations] = useState(0);
  const [usersList, setUsersList] = useState([]);
  const [transactionsMap, setTransactionsMap] = useState({});

  // Selection for operator detail drawer
  const [selectedOperatorId, setSelectedOperatorId] = useState(null);
  const [selectedOperatorName, setSelectedOperatorName] = useState('');
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Load all dashboard metrics
  async function fetchDashboardMetrics() {
    setLoading(true);
    setErrorMsg(null);
    try {
      const dashRes = await getDebtorsCreditorsData();
      
      if (dashRes && dashRes.success && dashRes.data) {
        setTotalRegistrations(dashRes.data.totalRegistrations?.total_registrations || 0);

        const fetchedUsers = dashRes.data.usersSummary || [];
        setUsersList(fetchedUsers.map((u) => ({
          id: u.id,
          name: u.name || '—',
          email: u.email || '—',
          phone: u.phone || '—',
          country: u.country || '—',
          registeredAt: u.created_at || '',
          status: u.is_active === 1 ? 'active' : 'inactive',
          totalTransactions: Number(u.total_transactions || 0),
          totalAmount: Number(u.total_amount || 0),
        })));

        // Map transactions to user
        const fetchedTransactions = dashRes.data.transactionDetails || [];
        const tMap = {};
        fetchedTransactions.forEach((t) => {
          if (t.operator_id) {
            if (!tMap[t.operator_id]) {
              tMap[t.operator_id] = [];
            }
            tMap[t.operator_id].push({
              id: t.transaction_id || Math.random().toString(36).substring(7),
              amount: t.amount,
              description: t.description || '—',
              date: t.transaction_date,
              type: t.transactionType || '—',
            });
          }
        });
        setTransactionsMap(tMap);
      }
    } catch (err) {
      console.error('Error fetching dashboard payload:', err);
      setErrorMsg('Failed to load data from the server. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  }

  // Trigger loading initially
  useEffect(() => {
    fetchDashboardMetrics();
  }, []);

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
      label: 'User',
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
      key: 'totalTransactions',
      label: 'Total Txns',
      sortable: true,
      render: v => <span className="text-sm font-semibold text-neutral-700 dark:text-neutral-300">{v ?? 0}</span>,
    },
    {
      key: 'totalAmount',
      label: 'Amount (₹)',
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
          View Details →
        </button>
      ),
    },
  ];

  const totalSum = usersList.reduce((acc, user) => acc + (user.totalAmount || 0), 0);

  return (
    <main id="main-content" className="flex-1 p-6 space-y-6 max-w-screen-2xl mx-auto w-full">
      
      {/* Title Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-neutral-200 dark:border-neutral-700 pb-5">
        <div>
          <h1 className="font-display font-bold text-2xl text-neutral-900 dark:text-neutral-50">
            Debtors-Creditors Panel
          </h1>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
            Super Admin access: Manage dashboard registrations and view transactions.
          </p>
        </div>

        {/* Filters and Actions */}
        <div className="flex items-center gap-3">
          <button 
            onClick={fetchDashboardMetrics}
            disabled={loading}
            aria-label="Refresh metrics"
            className="w-10 h-10 rounded-lg flex items-center justify-center border border-neutral-200 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-700 text-neutral-500 transition-colors disabled:opacity-50"
          >
            <RefreshCw size={18} className={loading ? 'animate-spin' : ''} />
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
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <KPICard 
          label="Total Amount (₹)" 
          value={`₹${formatNumber(totalSum)}`} 
          icon={BarChart2} 
        />
        <KPICard 
          label="Total Registrations" 
          value={loading ? '...' : formatNumber(totalRegistrations)}
          icon={Activity} 
        />
        <KPICard 
          label="Total Users" 
          value={loading ? '...' : usersList.length} 
          icon={Users} 
        />
      </div>

      {/* Operators / Users Section */}
      <div className="space-y-4 bg-white dark:bg-neutral-800 p-5 rounded-xl border border-neutral-200 dark:border-neutral-700">
        
        {/* Table Filter Toolbar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-4">
          <h3 className="font-display font-semibold text-neutral-900 dark:text-neutral-50 text-base flex-1">
            Registered Users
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
      <DebtorsCreditorsDrawer 
        isOpen={drawerOpen} 
        onClose={() => setDrawerOpen(false)} 
        operatorId={selectedOperatorId} 
        operatorName={selectedOperatorName} 
        transactions={transactionsMap[selectedOperatorId] || []}
      />

    </main>
  );
}
