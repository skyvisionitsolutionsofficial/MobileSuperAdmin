import axios from 'axios';

export const API_BASE_URL = 'http://192.168.1.15:4020';
// export const API_BASE_URL = 'https://dailycollectionapi.skyvisionitsolutions.online';
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor to attach JWT token to all requests if present
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('appsight_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default apiClient;
