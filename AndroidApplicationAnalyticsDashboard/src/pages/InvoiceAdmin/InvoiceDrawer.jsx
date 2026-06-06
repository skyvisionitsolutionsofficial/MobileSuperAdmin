import { useState, useEffect } from 'react';
import DrawerOverlay from '@/components/layout/DrawerOverlay/DrawerOverlay.jsx';
import Avatar from '@/components/atoms/Avatar/Avatar.jsx';
import Badge from '@/components/atoms/Badge/Badge.jsx';
import { invGetBillDetails } from '@/api/superAdminInv.js';
import { formatDate } from '@/utils/formatDate.js';
import { formatNumber } from '@/utils/formatNumber.js';
import { Clock, FileText, Zap } from '@/utils/icons.jsx';

export default function InvoiceDrawer({ isOpen, onClose, operatorId, operatorName }) {
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState(null);
  const [bills, setBills]     = useState([]);

  async function loadBills() {
    if (!operatorId) return;
    setLoading(true);
    setError(null);
    try {
      const res = await invGetBillDetails(operatorId);
      const rawList = res?.data || res;
      if (Array.isArray(rawList) && rawList.length > 0) {
        setBills(rawList.map((b, i) => ({
          id: b.bill_no || b.bill_id || b.invoice_id || b.id || `BILL-${1000 - i}`,
          amount: Number(b.grand_total || b.subtotal || b.amount || b.bill_amount || b.total_amount || 0),
          date: b.date || b.bill_date || b.created_at || '',
          status: b.status || 'issued',
          description: b.description || b.remarks || b.item_name || '—',
        })));
      } else {
        setBills([]);
      }
    } catch (err) {
      console.error('Error fetching bill details:', err);
      setBills([]);
      setError('Failed to load bill details. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (isOpen && operatorId) {
      loadBills();
    }
  }, [isOpen, operatorId]);

  return (
    <DrawerOverlay isOpen={isOpen} onClose={onClose} title="Invoice Bill Details">

      {/* Operator Header */}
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
            <Badge variant="active" label="INVOICE OPERATOR" className="mt-2" />
          </div>
        </div>

        {error && (
          <div className="mt-4 p-2.5 rounded-lg bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-800 text-[10px] text-red-700 dark:text-red-400 flex items-center gap-1.5">
            <Zap size={12} className="flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}
      </div>

      {/* Bill Count Summary */}
      {!loading && bills.length > 0 && (
        <div className="px-5 py-3 bg-success/5 dark:bg-success/10 border-b border-neutral-200 dark:border-neutral-700 flex items-center justify-between">
          <span className="text-xs text-neutral-500 dark:text-neutral-400">Total Bills</span>
          <span className="text-sm font-bold text-success">{bills.length}</span>
        </div>
      )}

      {/* Bills List */}
      <div className="p-5 overflow-y-auto max-h-[calc(100vh-280px)] space-y-3">
        {loading ? (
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
        ) : bills.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-14 h-14 rounded-2xl bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center mb-3">
              <FileText size={24} className="text-neutral-300" />
            </div>
            <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400">No bills found</p>
            <p className="text-xs text-neutral-400 dark:text-neutral-500 mt-1">
              No invoice records for this operator.
            </p>
          </div>
        ) : (
          bills.map((b) => (
            <div
              key={b.id}
              className="p-4 border border-neutral-200 dark:border-neutral-700 rounded-xl bg-white dark:bg-neutral-800 flex items-center justify-between hover:border-success/30 transition-all shadow-sm"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-neutral-900 dark:text-neutral-50">
                    {b.id}
                  </span>
                </div>
                {b.description && b.description !== '—' && (
                  <p className="text-[11px] text-neutral-500 dark:text-neutral-400 leading-relaxed max-w-[200px] truncate">
                    {b.description}
                  </p>
                )}
                {b.date && (
                  <div className="flex items-center gap-1.5 text-[11px] text-neutral-400">
                    <Clock size={11} />
                    <span>{formatDate(b.date, 'datetime')}</span>
                  </div>
                )}
              </div>

              <div className="text-right space-y-1">
                <p className="text-sm font-bold text-neutral-900 dark:text-neutral-50">
                  ₹{formatNumber(b.amount)}
                </p>
                <span className={`inline-block text-[9px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider ${
                  b.status?.toLowerCase() === 'paid' || b.status?.toLowerCase() === 'settled' || b.status?.toLowerCase() === 'active'
                    ? 'bg-green-50 text-success border border-green-200'
                    : b.status?.toLowerCase() === 'pending'
                    ? 'bg-amber-50 text-warning border border-amber-200'
                    : 'bg-blue-50 text-primary border border-blue-200'
                }`}>
                  {b.status}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </DrawerOverlay>
  );
}
