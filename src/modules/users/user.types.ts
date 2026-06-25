export interface UserResponse {
  id: string;
  firstName: string;
  lastName?: string;
  email: string;
  role: string;
  isActive: boolean;
  lastLoginAt?: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateEmployeeInput {
  firstName: string;
  lastName?: string;
  email: string;
  password: string;
  role: string;
}

export interface UpdateUserStatusInput {
  isActive: boolean;
}

export interface GetUsersQuery {
  role?: string;
}
