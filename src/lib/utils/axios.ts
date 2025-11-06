import axios, { AxiosError, AxiosInstance, InternalAxiosRequestConfig } from "axios";
import { toast } from "sonner";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

// Create axios instance
const axiosInstance: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor
axiosInstance.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // Get token from localStorage or cookie
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("access_token");
      if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

// Response interceptor
axiosInstance.interceptors.response.use(
  (response:any) => {
    return response;
  },
  async (error: AxiosError<{ message?: string }>) => {
    const { response } = error;

    if (response) {
      switch (response.status) {
        case 401:
          // Unauthorized - redirect to login
          if (typeof window !== "undefined") {
            localStorage.removeItem("access_token");
            window.location.href = "/login";
          }
          toast.error("Phiên đăng nhập hết hạn. Vui lòng đăng nhập lại.");
          break;
        case 403:
          toast.error("Bạn không có quyền truy cập.");
          break;
        case 404:
          toast.error("Không tìm thấy tài nguyên.");
          break;
        case 500:
          toast.error("Lỗi server. Vui lòng thử lại sau.");
          break;
        default:
          toast.error(response.data?.message || "Đã có lỗi xảy ra.");
      }
    } else if (error.request) {
      toast.error("Không thể kết nối đến server.");
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;

// // Helper function
// export const handleApiError = (error: unknown): string => {
//   if (axios.isAxiosError(error)) {
//     return error.response?.data?.message || error.message || "Đã có lỗi xảy ra";
//   }
//   return "Đã có lỗi xảy ra";
// };