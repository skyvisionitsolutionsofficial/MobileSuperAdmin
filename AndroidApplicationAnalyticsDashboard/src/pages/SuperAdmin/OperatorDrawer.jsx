import { useState, useEffect } from 'react';
import DrawerOverlay from '@/components/layout/DrawerOverlay/DrawerOverlay.jsx';
import Avatar from '@/components/atoms/Avatar/Avatar.jsx';
import Badge from '@/components/atoms/Badge/Badge.jsx';
import TabBar from '@/components/molecules/TabBar/TabBar.jsx';
import { getCollectionDetails, getContactDetails } from '@/api/dailyCollection.js';
import { formatDate } from '@/utils/formatDate.js';
import { formatNumber } from '@/utils/formatNumber.js';
import { Clock, Smartphone, BarChart2, Activity, Zap } from '@/utils/icons.jsx';

const DRAWER_TABS = [
  { id: 'collections', label: 'Collections' },
  { id: 'contacts',    label: 'Contacts History' },
];



export default function OperatorDrawer({ isOpen, onClose, operatorId, operatorName }) {
  const [activeTab, setActiveTab] = useState('collections');
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState(null);

  const [collections, setCollections] = useState([]);
  const [contacts, setContacts]       = useState([]);

  async function loadDetails() {
    if (!operatorId) return;
    setLoading(true);
    setError(null);
    try {
      // Fetch collections & contacts in parallel
      const [collRes, contRes] = await Promise.all([
        getCollectionDetails(operatorId).catch(() => null),
        getContactDetails(operatorId).catch(() => null)
      ]);

      // Map Collections payload
      // Real shape: { collection_id, operator_id, customer_id, amount, collection_date, collection_time, created_at }
      const rawList = collRes?.data ?? (Array.isArray(collRes) ? collRes : []);
      if (Array.isArray(rawList) && rawList.length > 0) {
        setCollections(rawList.map((c) => ({
          id: c.collection_id || c.id || '—',
          amount: Number(c.amount || 0),
          date: c.collection_date
            ? `${c.collection_date} ${c.collection_time || ''}`.trim()
            : (c.created_at || ''),
          paymentMode: c.payment_mode || c.mode || '—',
          status: c.status || 'collected',
        })));
      } else {
        setCollections([]);
      }

      // Map Contacts payload
      // Real shape: { id, operator_id, name, mobile_number, amount, paid, collection_type, created_at }
      const rawContactsList = contRes?.data ?? (Array.isArray(contRes) ? contRes : []);
      if (Array.isArray(rawContactsList) && rawContactsList.length > 0) {
        setContacts(rawContactsList.map((c) => ({
          id: c.id,
          name: c.name || 'Customer',
          phone: c.mobile_number || '—',
          amount: Number(c.amount || 0),
          paid: c.paid,
          collectionType: c.collection_type || '—',
          timestamp: c.created_at || '',
        })));
      } else {
        setContacts([]);
      }

    } catch (err) {
      console.error('Error fetching operator detail details:', err);
      setCollections([]);
      setContacts([]);
      setError('Failed to load live records. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (isOpen && operatorId) {
      loadDetails();
    }
  }, [isOpen, operatorId]);

  return (
    <DrawerOverlay isOpen={isOpen} onClose={onClose} title="Operator Details">
      
      {/* Operator Details Summary Header */}
      <div className="p-5 border-b border-neutral-200 dark:border-neutral-700 bg-neutral-50/50 dark:bg-neutral-900/30">
        <div className="flex items-center gap-4">
          <Avatar name={operatorName || 'Operator'} size="lg" />
          <div className="min-w-0">
            <h3 className="font-display font-semibold text-neutral-900 dark:text-neutral-50 text-base">
              {operatorName}
            </h3>
            <p className="text-xs text-neutral-400 dark:text-neutral-500 mt-0.5">
              Operator ID: <span className="font-mono">{operatorId}</span>
            </p>
            <Badge variant="active" label="DAILY COLLECTOR" className="mt-2" />
          </div>
        </div>

        {error && (
          <div className="mt-4 p-2.5 rounded-lg bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-800 text-[10px] text-blue-700 dark:text-blue-400 flex items-center gap-1.5">
            <Zap size={12} className="flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}
      </div>

      {/* Tab bar Navigation */}
      <TabBar tabs={DRAWER_TABS} activeTab={activeTab} onChange={setActiveTab} className="px-5" />

      {/* Dynamic Tab Contents */}
      <div className="p-5 overflow-y-auto max-h-[calc(100vh-280px)] space-y-4">
        
        {loading ? (
          // Skeleton loaders during dynamic fetch
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="p-4 border border-neutral-100 dark:border-neutral-700 rounded-xl space-y-2 animate-pulse">
                <div className="flex items-center justify-between">
                  <div className="h-4 w-20 bg-neutral-200 dark:bg-neutral-700 rounded" />
                  <div className="h-3 w-16 bg-neutral-100 dark:bg-neutral-700 rounded" />
                </div>
                <div className="h-3 w-32 bg-neutral-100 dark:bg-neutral-700 rounded" />
              </div>
            ))}
          </div>
        ) : activeTab === 'collections' ? (
          
          // Collections Logs
          <div className="space-y-3">
            {collections.length === 0 ? (
              <p className="text-sm text-neutral-400 text-center py-8">No collections recorded.</p>
            ) : (
              collections.map((c) => (
                <div 
                  key={c.id} 
                  className="p-4 border border-neutral-200 dark:border-neutral-700 rounded-xl bg-white dark:bg-neutral-800 flex items-center justify-between hover:border-primary/30 transition-all shadow-sm"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-neutral-900 dark:text-neutral-50">
                        {c.id}
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-neutral-100 dark:bg-neutral-700 text-neutral-600 dark:text-neutral-300">
                        {c.paymentMode}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[11px] text-neutral-400">
                      <Clock size={11} />
                      <span>{formatDate(c.date, 'datetime')}</span>
                    </div>
                  </div>

                  <div className="text-right space-y-1">
                    <p className="text-sm font-bold text-neutral-900 dark:text-neutral-50">
                      ₹{formatNumber(c.amount)}
                    </p>
                    <span className={`inline-block text-[9px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider ${
                      c.status === 'settled' 
                        ? 'bg-green-50 text-success border border-green-200' 
                        : 'bg-amber-50 text-warning border border-amber-200'
                    }`}>
                      {c.status}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>

        ) : (
          
          // Contact logs
          <div className="space-y-3">
            {contacts.length === 0 ? (
              <p className="text-sm text-neutral-400 text-center py-8">No contacts recorded.</p>
            ) : (
              contacts.map((log) => (
                <div 
                  key={log.id} 
                  className="p-4 border border-neutral-200 dark:border-neutral-700 rounded-xl bg-white dark:bg-neutral-800 space-y-2 hover:border-primary/30 transition-all shadow-sm"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                        {log.name}
                      </h4>
                      <p className="text-[11px] font-mono text-neutral-400 mt-0.5 flex items-center gap-1">
                        <Smartphone size={10} />
                        {log.phone}
                      </p>
                    </div>

                    <div className="text-right space-y-1">
                      <p className="text-sm font-bold text-neutral-900 dark:text-neutral-50">
                        ₹{formatNumber(log.amount)}
                      </p>
                      {log.timestamp && (
                        <p className="text-[10px] text-neutral-400 dark:text-neutral-500">
                          {formatDate(log.timestamp, 'datetime')}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 flex-wrap">
                    {log.collectionType && log.collectionType !== '—' && (
                      <span className="text-[10px] px-2 py-0.5 rounded bg-neutral-100 dark:bg-neutral-700 text-neutral-600 dark:text-neutral-300">
                        {log.collectionType}
                      </span>
                    )}
                    <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider ${
                      log.paid
                        ? 'bg-green-50 text-success border border-green-200'
                        : 'bg-amber-50 text-warning border border-amber-200'
                    }`}>
                      {log.paid ? 'Paid' : 'Pending'}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>

        )}
      </div>

    </DrawerOverlay>
  );
}
