export function formatNumber(n) {
  if (n == null) return '0';
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000)     return `${(n / 1_000).toFixed(1)}K`;
  return n.toLocaleString();
}

export function formatPercent(n, decimals = 1) {
  if (n == null) return '0%';
  return `${Number(n).toFixed(decimals)}%`;
}

export function formatDuration(seconds) {
  if (!seconds) return '0s';
  if (seconds < 60)   return `${seconds}s`;
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  if (m < 60) return s > 0 ? `${m}m ${s}s` : `${m}m`;
  const h = Math.floor(m / 60);
  const rem = m % 60;
  return rem > 0 ? `${h}h ${rem}m` : `${h}h`;
}

export function formatDelta(delta) {
  if (delta == null) return '';
  const sign = delta >= 0 ? '+' : '';
  return `${sign}${Number(delta).toFixed(1)}%`;
}
