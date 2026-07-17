import axios from 'axios';

export const API_BASE_URL = 'https://dailycollectionapi.skyvisionitsolutions.online';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('appsight_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

/**
 * 1. REGISTRATION COUNT
 */
export async function getRegistrationCount(startDate, endDate) {
  const response = await apiClient.post('/api/super-admin/registration-count', {
    start_date: startDate,
    end_date: endDate,
  });
  return response.data;
}

/**
 * 2. DASHBOARD
 */
export async function getDashboardData(startDate, endDate) {
  const response = await apiClient.post('/api/super-admin/dashboard', {
    start_date: startDate,
    end_date: endDate,
  });
  return response.data;
}

/**
 * 3. COLLECTION DETAILS
 */
export async function getCollectionDetails(operatorId) {
  const response = await apiClient.post('/api/super-admin/collection-details', {
    operator_id: Number(operatorId),
  });
  return response.data;
}

/**
 * 4. CONTACT DETAILS
 */
export async function getContactDetails(operatorId) {
  const response = await apiClient.post('/api/super-admin/contact-details', {
    operator_id: Number(operatorId),
  });
  return response.data;
}

/**
 * 5. GET ALL USER
 */
export async function getAllUsers(startDate, endDate) {
  const response = await apiClient.post('/api/super-admin/all-users', {
    start_date: startDate,
    end_date: endDate,
  });
  return response.data;
}

/**
 * 6. TOTAL COLLECTION SUM
 */
export async function getCollectionSum() {
  const response = await apiClient.get('/api/super-admin/collection-sum');
  return response.data;
}

/**
 * 7. GET CONTACT ID WISE (CONTACT COUNT)
 */
export async function getContactCount() {
  const response = await apiClient.get('/api/super-admin/contact-count');
  return response.data;
}
