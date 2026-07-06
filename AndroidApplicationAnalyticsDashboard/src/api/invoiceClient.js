import axios from 'axios';

/**
 * Axios client for the Invoice (INV) backend service.
 * Locally:     http://localhost:4010
 * Production:  https://invoiceapi.skyvisionitsolutions.online  (update if domain differs)
 */
// export const INV_API_BASE_URL = 'https://invoiceapi.skyvisionitsolutions.online';
export const INV_API_BASE_URL = 'http://192.168.1.15:4010';

const invClient = axios.create({
  baseURL: INV_API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Attach JWT token to every INV request (same token as DC service)
invClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('appsight_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default invClient;
