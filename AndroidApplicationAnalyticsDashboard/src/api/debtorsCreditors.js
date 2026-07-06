import debtorsCreditorsClient from './debtorsCreditorsClient.js';

export async function getDebtorsCreditorsData() {
  try {
    const response = await debtorsCreditorsClient.get('/api/dashboard');
    return response.data;
  } catch (error) {
    console.error('Mobile Dashboard Data fetch error:', error);
    throw error;
  }
}
