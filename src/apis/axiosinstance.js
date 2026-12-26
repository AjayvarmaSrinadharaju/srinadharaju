
import axios from "axios";
import { API_CONFIG } from "../constants/api";

const axiosInstance = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  timeout: API_CONFIG.TIME_OUT,
  headers: {
    "Content-Type": "application/json"
  }
});

// Request interceptor
axiosInstance.interceptors.request.use(
  (config) => {

    const token = localStorage.getItem(API_CONFIG.TOKEN);

    if (token) {
      config.headers[API_CONFIG.AUTHORIZATION] =
        `${API_CONFIG.BEARER} ${token}`;
    }

    return config;
  },

  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
axiosInstance.interceptors.response.use(

  (response) => {
    return response;
  },

  (error) => {
    return Promise.reject(error);
  }

);

export default axiosInstance;
