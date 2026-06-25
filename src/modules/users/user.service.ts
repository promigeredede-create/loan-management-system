import { Types } from "mongoose";
import { User } from "./user.model";
import {
  CreateEmployeeInput,
  GetUsersQuery,
  UpdateUserStatusInput,
  UserResponse,
} from "./user.types";
import { mapUserResponse } from "./user.mapper";
import { AppError } from "../../common/errors/app-error";
import { hashPassword } from "../../common/utils/hash";
import { ROLES } from "../../common/constants/roles";

const EMPLOYEE_ROLES = [
  ROLES.ADMIN,
  ROLES.SALES,
  ROLES.SANCTION,
  ROLES.DISBURSEMENT,
  ROLES.COLLECTION,
];

export const getMyProfile = async (userId: string): Promise<UserResponse> => {
  const user = await User.findById(userId);

  if (!user) {
    throw new AppError("User not found", 404);
  }

  return mapUserResponse(user);
};

export const getUsers = async (
  query: GetUsersQuery,
): Promise<UserResponse[]> => {
  const filter: Record<string, unknown> = {};

  if (query.role) {
    filter.role = query.role;
  }

  const users = await User.find(filter).sort({ createdAt: -1 });

  return users.map(mapUserResponse);
};

export const getUserById = async (userId: string): Promise<UserResponse> => {
  const user = await User.findById(userId);

  if (!user) {
    throw new AppError("User not found", 404);
  }

  return mapUserResponse(user);
};

export const createEmployeeUser = async (
  payload: CreateEmployeeInput,
): Promise<UserResponse> => {
  const { firstName, lastName, email, password, role } = payload;

  if (!EMPLOYEE_ROLES.includes(role as any)) {
    throw new AppError("Invalid employee role", 400);
  }

  if (role === ROLES.BORROWER) {
    throw new AppError(
      "Borrower cannot be created from employee endpoint",
      400,
    );
  }

  const existingUser = await User.findOne({
    email: email.trim().toLowerCase(),
  });

  if (existingUser) {
    throw new AppError("User already exists with this email", 409);
  }

  const hashedPassword = await hashPassword(password);

  const user = await User.create({
    firstName,
    lastName: lastName ?? "",
    email: email.trim().toLowerCase(),
    password: hashedPassword,
    role,
    isActive: true,
  });

  return mapUserResponse(user);
};

export const updateUserStatus = async (
  userId: string,
  payload: UpdateUserStatusInput,
): Promise<UserResponse> => {
  const user = await User.findById(userId);

  if (!user) {
    throw new AppError("User not found", 404);
  }

  user.isActive = payload.isActive;
  await user.save();

  return mapUserResponse(user);
};
