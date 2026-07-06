import apiClient from './dailyCollectionClient.js';

/**
 * 1. REGISTRATION COUNT
 * Method: POST
 * Path: /api/super-admin/registration-count
 * Body: { start_date, end_date }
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
 * Method: POST
 * Path: /api/super-admin/dashboard
 * Body: { start_date, end_date }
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
 * Method: POST
 * Path: /api/super-admin/collection-details
 * Body: { operator_id }
 */
export async function getCollectionDetails(operatorId) {
  const response = await apiClient.post('/api/super-admin/collection-details', {
    operator_id: Number(operatorId),
  });
  return response.data;
}

/**
 * 4. CONTACT DETAILS
 * Method: POST
 * Path: /api/super-admin/contact-details
 * Body: { operator_id }
 */
export async function getContactDetails(operatorId) {
  const response = await apiClient.post('/api/super-admin/contact-details', {
    operator_id: Number(operatorId),
  });
  return response.data;
}

/**
 * 5. GET ALL USER
 * Method: POST
 * Path: /api/super-admin/all-users
 * Body: { start_date, end_date }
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
 * Method: GET
 * Path: /api/super-admin/collection-sum
 */
export async function getCollectionSum() {
  const response = await apiClient.get('/api/super-admin/collection-sum');
  return response.data;
}

/**
 * 7. GET CONTACT ID WISE (CONTACT COUNT)
 * Method: GET
 * Path: /api/super-admin/contact-count
 */
export async function getContactCount() {
  const response = await apiClient.get('/api/super-admin/contact-count');
  return response.data;
}
