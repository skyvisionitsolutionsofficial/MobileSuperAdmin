// Mock Users Data — 10 users per app (50+ total)

const FIRST_NAMES = ['Arjun', 'Priya', 'Rahul', 'Neha', 'Vikram', 'Ananya', 'Ravi', 'Meera', 'Suresh', 'Kavya',
  'Aditya', 'Sneha', 'Rohan', 'Pooja', 'Karan', 'Divya', 'Nikhil', 'Shruti', 'Vivek', 'Ritika'];
const LAST_NAMES = ['Sharma', 'Patel', 'Mehta', 'Nair', 'Singh', 'Gupta', 'Kumar', 'Verma', 'Reddy', 'Joshi'];
const DEVICES = ['Pixel 8 Pro', 'Samsung Galaxy S24', 'OnePlus 12', 'Redmi Note 13', 'Realme GT 5', 'Vivo X100', 'Oppo Find X7'];
const OS_VERSIONS = ['Android 14', 'Android 13', 'Android 12', 'Android 14', 'Android 13'];
const APP_VERSIONS = ['4.2.1', '4.1.0', '4.0.3', '3.9.1', '5.0.2', '2.9.0', '1.5.3', '3.1.0'];

function randomFrom(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function daysAgo(n) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString();
}
function randomDate(minDaysAgo, maxDaysAgo) {
  return daysAgo(minDaysAgo + Math.floor(Math.random() * (maxDaysAgo - minDaysAgo)));
}

let userIdCounter = 1;

function generateUsers(appId, count) {
  return Array.from({ length: count }, (_, i) => {
    const firstName = FIRST_NAMES[(userIdCounter + i) % FIRST_NAMES.length];
    const lastName  = LAST_NAMES[(userIdCounter + i * 3) % LAST_NAMES.length];
    const name = `${firstName} ${lastName}`;
    const uid = `user-${String(userIdCounter + i).padStart(4, '0')}`;
    return {
      id: uid,
      appId,
      name,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@example.com`,
      avatarUrl: null,
      registrationDate: randomDate(0, 365),
      lastActive: randomDate(0, 14),
      totalSessions: Math.floor(Math.random() * 200) + 5,
      deviceModel: randomFrom(DEVICES),
      osVersion: randomFrom(OS_VERSIONS),
      appVersion: randomFrom(APP_VERSIONS),
    };
  });
}

export const MOCK_USERS_BY_APP = {
  'app-001': generateUsers('app-001', 40),
  'app-002': generateUsers('app-002', 30),
  'app-003': generateUsers('app-003', 20),
  'app-004': generateUsers('app-004', 50),
  'app-005': generateUsers('app-005', 10),
  'app-006': generateUsers('app-006', 60),
};

export function getUsersByApp(appId) {
  return MOCK_USERS_BY_APP[appId] || [];
}

export function getUserById(appId, userId) {
  const users = MOCK_USERS_BY_APP[appId] || [];
  return users.find(u => u.id === userId) || null;
}

export function getTopUsers(appId) {
  const users = getUsersByApp(appId);
  return [...users]
    .sort((a, b) => b.totalSessions - a.totalSessions)
    .slice(0, 5);
}
