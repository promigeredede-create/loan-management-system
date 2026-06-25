import { UserResponse } from "./user.types";

export const mapUserResponse = (user: any): UserResponse => ({
  id: user._id.toString(),
  firstName: user.firstName,
  lastName: user.lastName ?? "",
  email: user.email,
  role: user.role,
  isActive: user.isActive,
  lastLoginAt: user.lastLoginAt ?? null,
  createdAt: user.createdAt,
  updatedAt: user.updatedAt,
});
