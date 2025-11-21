import axios, { InternalAxiosRequestConfig } from "axios";
import { toast } from "react-toastify"; // Ensure react-toastify is installed
import "react-toastify/dist/ReactToastify.css"; // Import toast styles

// Below URL use for local
const API_URL = "http://localhost:3000/api";

const apiClient = axios.create({
  baseURL: API_URL,
  timeout: 60000,
  headers: {
    "Content-Type": "multipart/form-data",
    Accept: "application/json",
  },
});

// Add an interceptor to include Authorization token and check internet connectivity
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // Check internet connectivity
    if (!navigator.onLine) {
      toast.error("No internet connection. Please check your network.");
      return Promise.reject(new Error("No internet connection"));
    }

    const token = localStorage.getItem("ecomToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`; // Ensure correct Bearer token format
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor: Handle Errors Globally
apiClient.interceptors.response.use(
  (response) => {
    const { status_code } = response.data;

    if (status_code === 401) {
      localStorage.removeItem("ecomToken");
      window.location.href = "/signin";
    }

    return response;
  },
  (error) => {
    if (error.response) {
      const { status } = error.response;

      if (status === 401) {
        localStorage.removeItem("ecomToken");
        window.location.href = "/signin";
      } else if (status === 500) {
        console.error("Server error. Please try again later.");
      } else {
        console.error("An error occurred");
      }
    } else if (error.request) {
      toast.error("Network error. Please check your connection.");
    }

    return Promise.reject(error);
  }
);

export default apiClient;
