// Route path constants
export const ROUTES = {
  HOME:            '/',
  LOGIN:           '/login',
  FORGOT_PASSWORD: '/forgot-password',
  DASHBOARD:       '/dashboard',
  APP_DETAIL:      '/app/:appId',
  APP_USERS:       '/app/:appId/users',
  APP_ACTIVITY:    '/app/:appId/activity',
  SUPER_ADMIN:     '/super-admin',
};

export function appDetailPath(appId) {
  return `/app/${appId}`;
}
export function appUsersPath(appId) {
  return `/app/${appId}/users`;
}
export function appActivityPath(appId) {
  return `/app/${appId}/activity`;
}
