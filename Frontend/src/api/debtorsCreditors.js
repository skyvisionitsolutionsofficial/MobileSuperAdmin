import axios from "axios";

// export const MOBILE_DASHBOARD_API_BASE_URL =
//   "http://192.168.1.5:4030";
export const MOBILE_DASHBOARD_API_BASE_URL =
  "https://debitorscreditorsapi.skyvisionitsolutions.online";

const debtorsCreditorsClient = axios.create({
  baseURL: MOBILE_DASHBOARD_API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

debtorsCreditorsClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("appsight_token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export const getDebtorsCreditorsData = async () => {
  try {
    const { data } = await debtorsCreditorsClient.get("/api/dashboard");
    return data;
  } catch (error) {
    console.error(
      "Dashboard API Error:",
      error.response?.status,
      error.response?.data
    );
    throw error;
  }
};