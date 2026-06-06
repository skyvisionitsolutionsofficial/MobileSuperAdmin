import { useState } from 'react';
import Avatar from '@/components/atoms/Avatar/Avatar.jsx';
import { ChevronUp, ChevronDown } from '@/utils/icons.jsx';
import { formatDate, formatTimeAgo } from '@/utils/formatDate.js';
import { formatNumber } from '@/utils/formatNumber.js';

const PAGE_SIZE = 20;

export default function DataTable({ columns, data, onRowClick, isLoading = false }) {
  const [page, setPage]       = useState(1);
  const [sortKey, setSortKey]  = useState(null);
  const [sortDir, setSortDir]  = useState('asc');

  function handleSort(key) {
    if (sortKey === key) {
      setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
    setPage(1);
  }

  let sorted = [...data];
  if (sortKey) {
    sorted.sort((a, b) => {
      const aVal = a[sortKey];
      const bVal = b[sortKey];
      const cmp = typeof aVal === 'string'
        ? aVal.localeCompare(bVal)
        : (aVal ?? 0) - (bVal ?? 0);
      return sortDir === 'asc' ? cmp : -cmp;
    });
  }

  const total     = sorted.length;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const paginated  = sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  if (isLoading) {
    return (
      <div className="bg-white dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex items-center gap-4 p-4 border-b border-neutral-100 dark:border-neutral-700">
            <div className="w-9 h-9 rounded-full bg-neutral-200 dark:bg-neutral-700 animate-pulse" />
            <div className="flex-1 space-y-2">
              <div className="h-3 w-32 bg-neutral-200 dark:bg-neutral-700 rounded animate-pulse" />
              <div className="h-2 w-48 bg-neutral-100 dark:bg-neutral-700 rounded animate-pulse" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 overflow-hidden shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-sm" role="grid">
          <thead>
            <tr className="bg-neutral-50 dark:bg-neutral-900/50 border-b border-neutral-200 dark:border-neutral-700">
              {columns.map(col => (
                <th
                  key={col.key}
                  scope="col"
                  onClick={col.sortable ? () => handleSort(col.key) : undefined}
                  aria-sort={sortKey === col.key ? (sortDir === 'asc' ? 'ascending' : 'descending') : 'none'}
                  className={`text-left px-4 py-3 text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider whitespace-nowrap select-none ${col.sortable ? 'cursor-pointer hover:text-neutral-700 dark:hover:text-neutral-200' : ''}`}
                >
                  <span className="inline-flex items-center gap-1">
                    {col.label}
                    {col.sortable && sortKey === col.key && (
                      sortDir === 'asc' ? <ChevronUp size={12} /> : <ChevronDown size={12} />
                    )}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paginated.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="text-center py-12 text-neutral-400 text-sm">
                  No results found
                </td>
              </tr>
            ) : paginated.map(row => (
              <tr
                key={row.id}
                onClick={() => onRowClick?.(row)}
                className="border-b border-neutral-100 dark:border-neutral-700 last:border-none hover:bg-neutral-50 dark:hover:bg-neutral-700/50 cursor-pointer transition-colors group"
                tabIndex={0}
                onKeyDown={e => (e.key === 'Enter') && onRowClick?.(row)}
                role="row"
              >
                {columns.map(col => (
                  <td key={col.key} className="px-4 py-3.5 whitespace-nowrap">
                    {col.render ? col.render(row[col.key], row) : (
                      <span className="text-neutral-700 dark:text-neutral-300">{row[col.key]}</span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between px-4 py-3 border-t border-neutral-200 dark:border-neutral-700 text-sm">
          <span className="text-neutral-500 dark:text-neutral-400 text-xs">
            Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, total)} of {formatNumber(total)}
          </span>
          <div className="flex gap-1">
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-3 py-1.5 rounded-lg text-xs font-medium border border-neutral-200 dark:border-neutral-700 disabled:opacity-40 hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors"
            >
              Previous
            </button>
            <button
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="px-3 py-1.5 rounded-lg text-xs font-medium border border-neutral-200 dark:border-neutral-700 disabled:opacity-40 hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
