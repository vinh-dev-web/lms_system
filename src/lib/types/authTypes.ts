export interface User {
     id: string;
  email: string;
  name: string;
  role: "admin" | "teacher" | "student";
  avatar?: string;
  createdAt: string;
  updatedAt: string;
}
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  name: string;
  role?: "student" | "teacher";
}

export interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken?: string;
}