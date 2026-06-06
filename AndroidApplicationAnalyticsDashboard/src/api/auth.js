import apiClient from './client.js';

/**
 * Sends a login request to the API backend.
 * Try /api/login or /api/super-admin/login depending on server setup.
 */
export async function apiLogin(email, password) {
  try {
    // Attempt standard login path
    const response = await apiClient.post('/api/login', { email, password });
    return response.data;
  } catch (error) {
    // If /api/login isn't the active route, try standard admin portal login path
    try {
      const response = await apiClient.post('/api/super-admin/login', { email, password });
      return response.data;
    } catch (nestedError) {
      throw error.response?.data?.message || error.message || 'Authentication failed';
    }
  }
}
