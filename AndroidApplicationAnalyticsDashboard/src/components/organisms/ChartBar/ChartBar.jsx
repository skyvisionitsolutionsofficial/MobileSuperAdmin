import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { formatShortDate } from '@/utils/formatDate.js';
import { formatNumber } from '@/utils/formatNumber.js';
import { CHART_COLORS, REGISTRATION_PERIODS } from '@/utils/constants.js';

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-lg px-3 py-2 shadow-lg text-sm">
      <p className="text-neutral-500 text-xs mb-1">{label}</p>
      {payload.map((entry, i) => (
        <p key={i} className="font-semibold" style={{ color: entry.fill }}>
          {formatNumber(entry.value)} registrations
        </p>
      ))}
    </div>
  );
}

export default function ChartBar({ data, onPeriodChange, period = 'daily' }) {
  const formatted = (data || []).map(d => ({ ...d, date: formatShortDate(d.date) }));

  return (
    <div className="bg-white dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 p-5 shadow-sm">
      <div className="flex items-center justify-between mb-5">
        <h3 className="font-display font-semibold text-neutral-900 dark:text-neutral-50 text-sm">New Registrations</h3>
        <div className="flex gap-1 bg-neutral-100 dark:bg-neutral-700 rounded-lg p-0.5">
          {REGISTRATION_PERIODS.map(p => (
            <button
              key={p.value}
              onClick={() => onPeriodChange?.(p.value)}
              aria-pressed={period === p.value}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${
                period === p.value
                  ? 'bg-white dark:bg-neutral-600 text-neutral-900 dark:text-neutral-50 shadow-sm'
                  : 'text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>
      <div className="h-48" role="img" aria-label="New registrations bar chart">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={formatted} margin={{ top: 4, right: 4, left: -16, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(156,163,175,0.2)" vertical={false} />
            <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} tickFormatter={formatNumber} />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(26,86,219,0.05)' }} />
            <Bar dataKey="registrations" fill={CHART_COLORS[1]} radius={[4, 4, 0, 0]} maxBarSize={40} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
