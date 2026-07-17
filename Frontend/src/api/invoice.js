import axios from 'axios';

export const INV_API_BASE_URL = 'https://invoiceapi.skyvisionitsolutions.online';

const invClient = axios.create({
  baseURL: INV_API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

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

/**
 * 1. INV BILL DETAILS
 */
export async function invGetBillDetails(operatorId) {
  const response = await invClient.post('/api/super-admin/bill-details', {
    operator_id: Number(operatorId),
  });
  return response.data;
}

/**
 * 2. INV GET ALL USER
 */
export async function invGetAllUsers(startDate, endDate) {
  const response = await invClient.post('/api/super-admin/all-users', {
    start_date: startDate,
    end_date: endDate,
  });
  return response.data;
}

/**
 * 3. INV DASHBOARD
 */
export async function invGetDashboardData(startDate, endDate) {
  const response = await invClient.post('/api/super-admin/dashboard', {
    start_date: startDate,
    end_date: endDate,
  });
  return response.data;
}

/**
 * 4. INV REGISTRATION COUNT
 */
export async function invGetRegistrationCount(startDate, endDate) {
  const response = await invClient.post('/api/super-admin/registration-count', {
    start_date: startDate,
    end_date: endDate,
  });
  return response.data;
}

/**
 * 5. INV TOTAL BILL COUNT
 */
export async function invGetBillCount() {
  const response = await invClient.get('/api/super-admin/bill-count');
  return response.data;
}

/**
 * 6. INV GET BILL AMOUNT
 */
export async function invGetBillAmount() {
  const response = await invClient.get('/api/super-admin/bill-amount');
  return response.data;
}
