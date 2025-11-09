"use client";

import { useAuthStore } from "@/store/authStore";
import { authService } from "@/services/authService";
import { LoginCredentials, RegisterData } from "@/lib/types/authTypes";
import { useRouter } from "next/navigation";
import { ROUTES } from "@/lib/constants";
import { toast } from "sonner";

export const useAuth = () => {
    const router = useRouter();
    const {user,isAuthenticated,setAuth,logout:logoutStore} = useAuthStore();

    const login = async(credentials: LoginCredentials) => {
       try {
         const response = await authService.login(credentials);
        if(response){
            setAuth(response.user,response.accessToken);
            toast.success("Đăng nhập thành công!")
            router.push(ROUTES.DASHBOARD);
            return true
        }
       } catch (error) {
          toast.error("Đăng nhập thất bại. Vui lòng kiểm tra lại!");
      return false;
       }
    }
      const logout = async (): Promise<void> => {
    try {
      await authService.logout();
    } catch (error) {
      console.warn("Lỗi khi logout:", error);
    } finally {
      logoutStore();
      router.push(ROUTES.LOGIN);
    }
  };

  return {
    user,isAuthenticated,login,logout
  }
}