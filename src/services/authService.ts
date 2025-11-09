import axiosInstance, { handleApiError } from "@/lib/utils/axios";
import { API_ENDPOINTS } from "@/lib/constants";
import { AuthResponse, LoginCredentials, RegisterData, User } from "@/lib/types/authTypes";
import { toast } from "sonner";

export const authService = {
  async login(credentials: LoginCredentials): Promise<AuthResponse | null> {
    try {
      const { data } = await axiosInstance.post<AuthResponse>(
        API_ENDPOINTS.AUTH.LOGIN,
        credentials
      );
      toast.success("Đăng nhập thành công!");
      return data;
    } catch (error) {
      toast.error(handleApiError(error));
      return null;
    }
  },

  async register(userData: RegisterData): Promise<AuthResponse | null> {
    try {
      const { data } = await axiosInstance.post<AuthResponse>(
        API_ENDPOINTS.AUTH.REGISTER,
        userData
      );
      toast.success("Đăng ký thành công!");
      return data;
    } catch (error) {
      toast.error(handleApiError(error));
      return null;
    }
  },

  async logout(): Promise<void> {
    try {
      await axiosInstance.post(API_ENDPOINTS.AUTH.LOGOUT);
      toast.success("Đăng xuất thành công!");
    } catch (error) {
      console.error("Logout error:", error);
    }
  },

  async getCurrentUser(): Promise<User | null> {
    try {
      const { data } = await axiosInstance.get<User>(API_ENDPOINTS.AUTH.ME);
      return data;
    } catch (error) {
      return null;
    }
  },
};