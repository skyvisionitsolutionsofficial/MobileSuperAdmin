import invClient from './invoiceClient.js';

/**
 * INV SERVICE — All endpoints hit http://localhost:4010 (locally)
 * Production base: https://invoiceapi.skyvisionitsolutions.online
 */

/**
 * 1. INV BILL DETAILS
 * Method: POST
 * Path:   /api/super-admin/bill-details
 * Body:   { operator_id }
 */
export async function invGetBillDetails(operatorId) {
  const response = await invClient.post('/api/super-admin/bill-details', {
    operator_id: Number(operatorId),
  });
  return response.data;
}

/**
 * 2. INV GET ALL USER
 * Method: POST
 * Path:   /api/super-admin/all-users
 * Body:   { start_date, end_date }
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
 * Method: POST
 * Path:   /api/super-admin/dashboard
 * Body:   { start_date, end_date }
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
 * Method: POST
 * Path:   /api/super-admin/registration-count
 * Body:   { start_date, end_date }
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
 * Method: GET
 * Path:   /api/super-admin/bill-count
 */
export async function invGetBillCount() {
  const response = await invClient.get('/api/super-admin/bill-count');
  return response.data;
}

/**
 * 6. INV GET BILL AMOUNT
 * Method: GET
 * Path:   /api/super-admin/bill-amount
 */
export async function invGetBillAmount() {
  const response = await invClient.get('/api/super-admin/bill-amount');
  return response.data;
}
