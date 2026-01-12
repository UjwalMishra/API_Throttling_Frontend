import axios from "axios";
import { getAccessToken, setAccessToken, removeAccessToken } from "../utils/token";

const api = axios.create({
  baseURL: "http://localhost:8000/api",
  withCredentials: true, // for refresh-token cookie
});

// Attach access token to every request
api.interceptors.request.use((config) => {
  const token = getAccessToken();

  if (token) {  
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Handle expired access token
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // If access token expired
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        // Call refresh-token API
        const res = await axios.post(
          "http://localhost:5000/api/auth/refresh-token",
          {},
          { withCredentials: true }
        );

        const newAccessToken = res.data.accessToken;

        // Save new token
        setAccessToken(newAccessToken);

        // Retry original request
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        return api(originalRequest);
      } catch (err) {
        // Refresh failed → logout
        removeAccessToken();
        window.location.href = "/login";
      }
    }

    return Promise.reject(error);
  }
);

export default api;
