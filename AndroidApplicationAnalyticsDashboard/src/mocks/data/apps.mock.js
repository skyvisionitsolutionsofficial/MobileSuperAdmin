// Mock Apps Data — 6 Android apps with full metadata

export const MOCK_APPS = [
  {
    id: 'daily-collection',
    name: 'Daily Collection',
    packageName: 'online.skyvisionitsolutions.dailycollection',
    iconUrl: null,
    iconColor: '#1A56DB',
    version: '1.0.0',
    status: 'active',
    registeredAt: '2026-05-01T00:00:00Z',
    totalUsers: 5,
    todayVisits: 74,
    visitsDelta: 12.4,
    lastActive: new Date().toISOString(),
    dau: 5,
    mau: 15,
    avgSessionDuration: 342,
    crashRate: 0.1,
  },
];

// Generate visit time-series data
function generateVisitData(appId, days) {
  const baseVisits = {
    'app-001': 3200, 'app-002': 4800, 'app-003': 2100,
    'app-004': 7200, 'app-005': 0,    'app-006': 11000,
  };
  const base = baseVisits[appId] || 3000;
  const data = [];
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const variation = 0.7 + Math.random() * 0.6;
    const trend = 1 + (0.005 * (days - i));
    data.push({
      date: date.toISOString().split('T')[0],
      visits: Math.round(base * variation * trend),
    });
  }
  return data;
}

// Generate registration data
function generateRegistrationData(appId, days) {
  const baseRegs = {
    'app-001': 120, 'app-002': 85, 'app-003': 40,
    'app-004': 200, 'app-005': 0, 'app-006': 350,
  };
  const base = baseRegs[appId] || 80;
  const data = [];
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const variation = 0.5 + Math.random() * 1.0;
    data.push({
      date: date.toISOString().split('T')[0],
      registrations: Math.round(base * variation),
    });
  }
  return data;
}

export function getVisitData(appId, range) {
  const days = range === '7d' ? 7 : range === '30d' ? 30 : 90;
  return generateVisitData(appId, days);
}

export function getRegistrationData(appId, period) {
  const days = period === 'weekly' ? 56 : 30;
  const daily = generateRegistrationData(appId, days);
  if (period === 'weekly') {
    const weekly = [];
    for (let i = 0; i < daily.length; i += 7) {
      const week = daily.slice(i, i + 7);
      const weekStart = week[0]?.date;
      const total = week.reduce((sum, d) => sum + d.registrations, 0);
      if (weekStart) weekly.push({ date: weekStart, registrations: total });
    }
    return weekly;
  }
  return daily;
}
