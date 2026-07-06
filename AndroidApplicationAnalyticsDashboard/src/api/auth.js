import apiClient from './dailyCollectionClient.js';

/**
 * Sends a login request to the API backend.
 * Try /api/login or /api/super-admin/login depending on server setup.
 */
export async function apiLogin(phoneNumber, password) {
  try {
    const response = await apiClient.post('/api/auth/admin-login', {
      phone_number: phoneNumber,
      password,
    });
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || error.response?.data?.error || error.message || 'Authentication failed';
  }
}

