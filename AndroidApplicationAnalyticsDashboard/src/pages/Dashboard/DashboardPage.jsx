import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AppCard from '@/components/molecules/AppCard/AppCard.jsx';
import SearchBar from '@/components/molecules/SearchBar/SearchBar.jsx';
import SortDropdown from '@/components/molecules/SortDropdown/SortDropdown.jsx';
import KPICard from '@/components/molecules/KPICard/KPICard.jsx';
import Skeleton from '@/components/atoms/Skeleton/Skeleton.jsx';
import { formatNumber } from '@/utils/formatNumber.js';
import { Users, BarChart2, Activity, Package } from '@/utils/icons.jsx';
import { getCollectionSum, getContactCount, getRegistrationCount } from '@/api/dailyCollection.js';
import { invGetBillCount, invGetBillAmount, invGetRegistrationCount } from '@/api/invoice.js';
import { getDebtorsCreditorsData } from '@/api/debtorsCreditors.js';

/**
 * Two real registered applications:
 *   1. Daily Collection  — DC backend (port 4020)
 *   2. Invoice           — INV backend (port 4010)
 */
const BASE_APPS = [
  {
    id: 'daily-collection',
    name: 'Daily Collection',
    packageName: 'online.skyvisionitsolutions.dailycollection',
    iconUrl: null,
    iconColor: '#1A56DB',
    version: '1.0.0',
    status: 'active',
    registeredAt: '2026-05-01T00:00:00Z',
    // These are overwritten by live API data below
    totalUsers: 0,
    todayVisits: 0,
    visitsDelta: 0,
    lastActive: new Date().toISOString(),
    dau: 0,
    mau: 0,
    avgSessionDuration: 0,
    crashRate: 0,
  },
  {
    id: 'invoice',
    name: 'Invoice',
    packageName: 'online.skyvisionitsolutions.invoice',
    iconUrl: null,
    iconColor: '#0E9F6E',
    version: '1.0.0',
    status: 'active',
    registeredAt: '2026-05-01T00:00:00Z',
    // These are overwritten by live API data below
    totalUsers: 0,
    todayVisits: 0,
    visitsDelta: 0,
    lastActive: new Date().toISOString(),
    dau: 0,
    mau: 0,
    avgSessionDuration: 0,
    crashRate: 0,
  },
  {
    id: 'mobile-dashboard',
    name: 'Debtors-Creditors',
    packageName: 'online.skyvisionitsolutions.mobiledashboard',
    iconUrl: null,
    iconColor: '#7C3AED',
    version: '1.0.0',
    status: 'active',
    registeredAt: '2026-06-01T00:00:00Z',
    totalUsers: 0,
    todayVisits: 0,
    visitsDelta: 0,
    lastActive: new Date().toISOString(),
    dau: 0,
    mau: 0,
    avgSessionDuration: 0,
    crashRate: 0,
  },
];

function sortApps(apps, sortBy) {
  const sorted = [...apps];
  switch (sortBy) {
    case 'most_users':     return sorted.sort((a, b) => b.totalUsers - a.totalUsers);
    case 'most_visits':    return sorted.sort((a, b) => b.todayVisits - a.todayVisits);
    case 'recently_added': return sorted.sort((a, b) => new Date(b.registeredAt) - new Date(a.registeredAt));
    case 'alphabetical':   return sorted.sort((a, b) => a.name.localeCompare(b.name));
    default: return sorted;
  }
}

export default function DashboardPage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('most_users');
  const [loading, setLoading] = useState(true);
  const [apps, setApps] = useState(BASE_APPS);

  // Summary KPI totals
  const [totalCollectionSum, setTotalCollectionSum] = useState(0);
  const [totalContacts, setTotalContacts]           = useState(0);
  const [totalBillCount, setTotalBillCount]         = useState(0);
  const [totalBillAmount, setTotalBillAmount]       = useState(0);

  async function fetchDashboardStats() {
    setLoading(true);
    try {
      const [sumRes, contactRes, billCountRes, billAmountRes, dcRegRes, invRegRes, mobileDashRes] = await Promise.allSettled([
        getCollectionSum(),
        getContactCount(),
        invGetBillCount(),
        invGetBillAmount(),
        getRegistrationCount('2026-05-01', '2026-05-31'),
        invGetRegistrationCount('2026-05-01', '2026-05-31'),
        getDebtorsCreditorsData(),
      ]);

      /**
       * DC collection-sum
       * Shape: { success, data: [{ operator_id, full_name, total_collection_amount }] }
       */
      let dcSum = 0;
      if (sumRes.status === 'fulfilled' && sumRes.value) {
        const list = sumRes.value?.data ?? (Array.isArray(sumRes.value) ? sumRes.value : []);
        dcSum = list.reduce((acc, row) => acc + Number(row.total_collection_amount || 0), 0);
      }
      setTotalCollectionSum(dcSum);

      /**
       * DC contact-count
       * Shape: { success, data: [{ operator_id, full_name, total_contacts }] }
       */
      let dcContacts = 0;
      if (contactRes.status === 'fulfilled' && contactRes.value) {
        const list = contactRes.value?.data ?? (Array.isArray(contactRes.value) ? contactRes.value : []);
        dcContacts = list.reduce((acc, row) => acc + Number(row.total_contacts || 0), 0);
      }
      setTotalContacts(dcContacts);

      // INV — total bill count
      let invBillCount = 0;
      if (billCountRes.status === 'fulfilled' && billCountRes.value) {
        const v = billCountRes.value;
        if (v && Array.isArray(v.data)) {
          invBillCount = v.data.reduce((sum, item) => sum + Number(item.total_bills || 0), 0);
        } else if (v && Array.isArray(v)) {
          invBillCount = v.reduce((sum, item) => sum + Number(item.total_bills || 0), 0);
        } else {
          invBillCount = Number(
            v.total_bills ?? v.bill_count ?? v.count ?? v.data?.total_bills ?? 0
          );
        }
      }
      setTotalBillCount(invBillCount);

      // INV — total bill amount
      let invBillAmount = 0;
      if (billAmountRes.status === 'fulfilled' && billAmountRes.value) {
        const v = billAmountRes.value;
        if (v && Array.isArray(v.data)) {
          invBillAmount = v.data.reduce((sum, item) => sum + Number(item.total_amount || 0), 0);
        } else if (v && Array.isArray(v)) {
          invBillAmount = v.reduce((sum, item) => sum + Number(item.total_amount || 0), 0);
        } else {
          invBillAmount = Number(
            v.total_amount ?? v.bill_amount ?? v.amount ?? v.data?.total_amount ?? 0
          );
        }
      }
      setTotalBillAmount(invBillAmount);

      // DC Registration Count
      let dcRegistrations = 0;
      if (dcRegRes.status === 'fulfilled' && dcRegRes.value) {
        const list = dcRegRes.value?.data ?? (Array.isArray(dcRegRes.value) ? dcRegRes.value : []);
        if (Array.isArray(list) && list.length > 0) {
          dcRegistrations = Number(list[0]?.total_registrations || 0);
        }
      }

      // INV Registration Count
      let invRegistrations = 0;
      if (invRegRes.status === 'fulfilled' && invRegRes.value) {
        const list = invRegRes.value?.data ?? (Array.isArray(invRegRes.value) ? invRegRes.value : []);
        if (Array.isArray(list) && list.length > 0) {
          invRegistrations = Number(list[0]?.total_registrations || 0);
        }
      }

      // Mobile Dashboard Registration Count
      let mobileRegistrations = 0;
      if (mobileDashRes.status === 'fulfilled' && mobileDashRes.value) {
        mobileRegistrations = Number(mobileDashRes.value?.data?.totalRegistrations?.total_registrations || 0);
      }

      setApps([
        { ...BASE_APPS[0], totalUsers: dcRegistrations, todayVisits: dcRegistrations },
        { ...BASE_APPS[1], totalUsers: invRegistrations, todayVisits: invRegistrations },
        { ...BASE_APPS[2], totalUsers: mobileRegistrations, todayVisits: mobileRegistrations },
      ]);
    } catch (err) {
      console.error('Dashboard stats error:', err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const filtered = sortApps(
    apps.filter(app =>
      !search ||
      app.name.toLowerCase().includes(search.toLowerCase()) ||
      app.packageName.toLowerCase().includes(search.toLowerCase())
    ),
    sortBy
  );

  const mostActive = apps.reduce(
    (best, a) => a.todayVisits > best.todayVisits ? a : best,
    apps[0]
  );

  return (
    <main id="main-content" className="flex-1 p-6 space-y-6 max-w-screen-2xl mx-auto w-full">
      {/* Summary Stats Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard label="Total Apps"           value={apps.length}                          icon={Package} />
        <KPICard label="DC Collection Sum"    value={`₹${formatNumber(totalCollectionSum)}`} icon={BarChart2} />
        <KPICard label="INV Total Bills"      value={formatNumber(totalBillCount)}         icon={Activity} />
        <KPICard label="Most Active App"      value={mostActive?.name ?? '—'}              icon={Users} />
      </div>

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search apps by name or package..."
          className="flex-1 max-w-md"
        />
        <SortDropdown value={sortBy} onChange={setSortBy} />
      </div>

      {/* App Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="bg-white dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 p-5 space-y-3">
              <div className="flex gap-3">
                <Skeleton width="w-12" height="h-12" rounded="rounded-xl" />
                <div className="flex-1 space-y-2">
                  <Skeleton height="h-4" width="w-3/4" />
                  <Skeleton height="h-3" width="w-full" />
                </div>
              </div>
              <Skeleton height="h-px" />
              <div className="grid grid-cols-2 gap-3">
                <Skeleton height="h-4" />
                <Skeleton height="h-4" />
              </div>
            </div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <div className="w-20 h-20 rounded-2xl bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center mb-4">
            <Package size={36} className="text-neutral-300" />
          </div>
          <h3 className="font-display font-semibold text-neutral-700 dark:text-neutral-300 text-lg mb-2">No apps found</h3>
          <p className="text-neutral-400 text-sm">
            {search ? `No results for "${search}"` : 'No apps have been registered yet.'}
          </p>
          {search && (
            <button
              onClick={() => setSearch('')}
              className="mt-4 text-sm text-primary hover:text-primary-dark font-medium"
            >
              Clear search
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(app => (
            <AppCard
              key={app.id}
              app={app}
              onClick={() =>
                navigate(
                  app.id === 'daily-collection' ? '/super-admin' :
                  app.id === 'invoice'          ? '/invoice-admin' :
                  app.id === 'mobile-dashboard' ? '/debtors-creditors-admin' :
                  `/app/${app.id}`
                )
              }
            />
          ))}
        </div>
      )}
    </main>
  );
}
