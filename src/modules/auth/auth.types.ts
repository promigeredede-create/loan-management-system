export interface RegisterInput {
  firstName: string;
  lastName?: string;
  email: string;
  password: string;
  role?: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface AuthUserResponse {
  id: string;
  firstName: string;
  lastName?: string;
  email: string;
  role: string;
  isActive: boolean;
}

export interface AuthResponse {
  token: string;
  user: AuthUserResponse;
}
