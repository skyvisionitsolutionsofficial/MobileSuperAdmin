import axios from 'axios';

/**
 * Axios client for the Mobile Dashboard backend service.
 * Locally:     http://198.168.1.15:4030
 */
export const MOBILE_DASHBOARD_API_BASE_URL = 'http://192.168.1.15:4030';

const mobileDashboardClient = axios.create({
  baseURL: MOBILE_DASHBOARD_API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Attach JWT token to every request
mobileDashboardClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('appsight_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default mobileDashboardClient;
