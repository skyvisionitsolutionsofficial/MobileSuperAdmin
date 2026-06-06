// Mock Activity Events Data

import { MOCK_USERS_BY_APP } from './users.mock.js';

const EVENT_TYPES = ['screen_view','button_click','purchase','login','logout','error','search','notification_open','app_open','app_close'];
const SCREEN_NAMES = ['HomeScreen','ProductList','ProductDetail','Cart','Checkout','Profile','Settings','Search','Notifications','Dashboard'];
const EVENT_NAMES = {
  screen_view:       'screen_viewed',
  button_click:      'button_tapped',
  purchase:          'purchase_complete',
  login:             'user_login',
  logout:            'user_logout',
  error:             'app_error',
  search:            'search_performed',
  notification_open: 'notification_clicked',
  app_open:          'app_opened',
  app_close:         'app_closed',
};

function randomFrom(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

function generateEvents(appId, count) {
  const users = MOCK_USERS_BY_APP[appId] || [];
  if (!users.length) return [];
  const events = [];
  for (let i = 0; i < count; i++) {
    const user = randomFrom(users);
    const eventType = randomFrom(EVENT_TYPES);
    const minutesAgo = Math.floor(Math.random() * 43200); // up to 30 days
    const ts = new Date(Date.now() - minutesAgo * 60000).toISOString();
    events.push({
      id: `evt-${appId}-${String(i).padStart(5,'0')}`,
      appId,
      userId: user.id,
      userName: user.name,
      userAvatarUrl: null,
      sessionId: `sess-${user.id}-${Math.floor(i / 5)}`,
      timestamp: ts,
      eventType,
      eventName: EVENT_NAMES[eventType],
      screenName: randomFrom(SCREEN_NAMES),
      metadata: eventType === 'purchase'
        ? { amount: (Math.random() * 5000 + 99).toFixed(2), currency: 'INR', productId: `prod-${Math.floor(Math.random() * 1000)}` }
        : eventType === 'error'
        ? { code: `ERR_${Math.floor(Math.random() * 999)}`, message: 'Unexpected error occurred' }
        : eventType === 'search'
        ? { query: randomFrom(['shoes','phone','laptop','shirt','book']), results: Math.floor(Math.random() * 200) }
        : { duration: Math.floor(Math.random() * 300) },
    });
  }
  return events.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
}

export const MOCK_ACTIVITY_BY_APP = {
  'app-001': generateEvents('app-001', 200),
  'app-002': generateEvents('app-002', 150),
  'app-003': generateEvents('app-003', 80),
  'app-004': generateEvents('app-004', 300),
  'app-005': generateEvents('app-005', 20),
  'app-006': generateEvents('app-006', 400),
};

export function getActivityByApp(appId) {
  return MOCK_ACTIVITY_BY_APP[appId] || [];
}

export function getActivityByUser(appId, userId) {
  const events = MOCK_ACTIVITY_BY_APP[appId] || [];
  return events.filter(e => e.userId === userId);
}

export function getSessionsByUser(appId, userId) {
  const events = getActivityByUser(appId, userId);
  const sessionMap = {};
  events.forEach(e => {
    if (!sessionMap[e.sessionId]) {
      sessionMap[e.sessionId] = {
        id: e.sessionId,
        userId,
        appId,
        startTime: e.timestamp,
        endTime: e.timestamp,
        eventCount: 0,
        appVersion: '1.0.0',
      };
    }
    const s = sessionMap[e.sessionId];
    if (new Date(e.timestamp) < new Date(s.startTime)) s.startTime = e.timestamp;
    if (new Date(e.timestamp) > new Date(s.endTime))   s.endTime = e.timestamp;
    s.eventCount++;
  });
  return Object.values(sessionMap)
    .map(s => ({
      ...s,
      duration: Math.round((new Date(s.endTime) - new Date(s.startTime)) / 1000),
    }))
    .sort((a, b) => new Date(b.startTime) - new Date(a.startTime));
}
