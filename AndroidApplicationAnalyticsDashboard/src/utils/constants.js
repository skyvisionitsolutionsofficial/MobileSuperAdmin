// App-wide constants

export const APP_NAME = 'AppSight';

export const CHART_COLORS = ['#1A56DB', '#0E9F6E', '#FF8800', '#7C3AED', '#F05252', '#06B6D4'];

export const PAGE_SIZE = 20;

export const SORT_OPTIONS = [
  { value: 'most_users',     label: 'Most Users' },
  { value: 'most_visits',    label: 'Most Visits' },
  { value: 'recently_added', label: 'Recently Added' },
  { value: 'alphabetical',   label: 'Alphabetical' },
];

export const EVENT_TYPES = [
  { value: 'all',               label: 'All Events' },
  { value: 'screen_view',       label: 'Screen View' },
  { value: 'button_click',      label: 'Button Click' },
  { value: 'purchase',          label: 'Purchase' },
  { value: 'login',             label: 'Login' },
  { value: 'logout',            label: 'Logout' },
  { value: 'error',             label: 'Error' },
  { value: 'search',            label: 'Search' },
  { value: 'notification_open', label: 'Notification Open' },
  { value: 'app_open',          label: 'App Open' },
  { value: 'app_close',         label: 'App Close' },
];

export const CHART_RANGES = [
  { value: '7d',  label: '7D' },
  { value: '30d', label: '30D' },
  { value: '90d', label: '90D' },
];

export const REGISTRATION_PERIODS = [
  { value: 'daily',  label: 'Daily' },
  { value: 'weekly', label: 'Weekly' },
];

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

export const MOCK_CREDENTIALS = {
  email:    'admin@appsight.io',
  password: 'password123',
};
