import { useState } from 'react';
import DrawerOverlay from '@/components/layout/DrawerOverlay/DrawerOverlay.jsx';
import Avatar from '@/components/atoms/Avatar/Avatar.jsx';
import Badge from '@/components/atoms/Badge/Badge.jsx';
import TabBar from '@/components/molecules/TabBar/TabBar.jsx';
import { formatDate } from '@/utils/formatDate.js';
import { formatNumber } from '@/utils/formatNumber.js';
import { Clock } from '@/utils/icons.jsx';

const DRAWER_TABS = [
  { id: 'transactions', label: 'Transactions' },
];

export default function DebtorsCreditorsDrawer({ isOpen, onClose, operatorId, operatorName, transactions }) {
  const [activeTab, setActiveTab] = useState('transactions');

  return (
    <DrawerOverlay isOpen={isOpen} onClose={onClose} title="User Details">
      
      {/* Operator Details Summary Header */}
      <div className="p-5 border-b border-neutral-200 dark:border-neutral-700 bg-neutral-50/50 dark:bg-neutral-900/30">
        <div className="flex items-center gap-4">
          <Avatar name={operatorName || 'User'} size="lg" />
          <div className="min-w-0">
            <h3 className="font-display font-semibold text-neutral-900 dark:text-neutral-50 text-base">
              {operatorName}
            </h3>
            <p className="text-xs text-neutral-400 dark:text-neutral-500 mt-0.5">
              User ID: <span className="font-mono">{operatorId}</span>
            </p>
            <Badge variant="active" label="REGISTERED USER" className="mt-2" />
          </div>
        </div>
      </div>

      {/* Tab bar Navigation */}
      <TabBar tabs={DRAWER_TABS} activeTab={activeTab} onChange={setActiveTab} className="px-5" />

      {/* Dynamic Tab Contents */}
      <div className="p-5 overflow-y-auto max-h-[calc(100vh-280px)] space-y-4">
        
        {activeTab === 'transactions' && (
          <div className="space-y-3">
            {!transactions || transactions.length === 0 ? (
              <p className="text-sm text-neutral-400 text-center py-8">No transactions recorded.</p>
            ) : (
              transactions.map((t, index) => (
                <div 
                  key={t.id || index} 
                  className="p-4 border border-neutral-200 dark:border-neutral-700 rounded-xl bg-white dark:bg-neutral-800 flex items-center justify-between hover:border-primary/30 transition-all shadow-sm"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-neutral-900 dark:text-neutral-50">
                        {t.id}
                      </span>
                      {t.type && t.type !== '—' && (
                        <span className="text-[10px] px-2 py-0.5 rounded bg-neutral-100 dark:bg-neutral-700 text-neutral-600 dark:text-neutral-300">
                          {t.type}
                        </span>
                      )}
                    </div>
                    {t.date && (
                      <div className="flex items-center gap-1.5 text-[11px] text-neutral-400">
                        <Clock size={11} />
                        <span>{formatDate(t.date, 'datetime')}</span>
                      </div>
                    )}
                    {t.description && t.description !== '—' && (
                      <p className="text-xs text-neutral-500 mt-1">{t.description}</p>
                    )}
                  </div>

                  <div className="text-right space-y-1">
                    <p className="text-sm font-bold text-neutral-900 dark:text-neutral-50">
                      ₹{formatNumber(t.amount || 0)}
                    </p>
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
