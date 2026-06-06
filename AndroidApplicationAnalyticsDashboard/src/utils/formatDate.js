export function formatDate(dateStr, fmt = 'short') {
  if (!dateStr) return '';
  try {
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return 'Invalid date';

    if (fmt === 'short') {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    }
    if (fmt === 'datetime') {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
        + ' · '
        + date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    }
    if (fmt === 'time') {
      return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    }
    if (fmt === 'chart') {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }
    return date.toLocaleDateString('en-US');
  } catch {
    return 'Invalid date';
  }
}

export function formatTimeAgo(dateStr) {
  if (!dateStr) return '';
  try {
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now - date;
    const diffSec = Math.floor(diffMs / 1000);
    const diffMin = Math.floor(diffSec / 60);
    const diffHr  = Math.floor(diffMin / 60);
    const diffDay = Math.floor(diffHr  / 24);

    if (diffSec < 60)  return 'just now';
    if (diffMin < 60)  return `${diffMin}m ago`;
    if (diffHr  < 24)  return `${diffHr}h ago`;
    if (diffDay < 30)  return `${diffDay}d ago`;
    return formatDate(dateStr, 'short');
  } catch {
    return '';
  }
}

export function formatTimestamp(dateStr) {
  return formatDate(dateStr, 'datetime');
}

export function formatShortDate(dateStr) {
  return formatDate(dateStr, 'chart');
}

export function toISODate(date) {
  if (!date) return null;
  return new Date(date).toISOString().split('T')[0];
}
