import { apiClient } from "./dailyCollection";

/**
 * Admin Login
 */
export async function login(phoneNumber, password) {
  try {
    const response = await apiClient.post("/api/auth/admin-login", {
      phone_number: phoneNumber,
      password,
    });

    const data = response.data;

    console.log(data);

    // Robust token parsing
    let token = null;
    if (data) {
      if (data.token) token = data.token;
      else if (data.data && data.data.token) token = data.data.token;
      else if (data.accessToken) token = data.accessToken;
      else if (data.data && data.data.accessToken) token = data.data.accessToken;
      else if (data.access_token) token = data.access_token;
    }

    if (token && token !== "undefined" && token !== "null") {
      localStorage.setItem("appsight_token", token);
    }

    return data;
  } catch (error) {
    throw (
      error.response?.data?.message ||
      error.response?.data?.error ||
      error.message
    );
  }
}