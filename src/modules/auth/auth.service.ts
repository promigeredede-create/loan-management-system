import { User } from "../users/user.model";
import { AppError } from "../../common/errors/app-error";
import { comparePassword, hashPassword } from "../../common/utils/hash";
import { signAccessToken } from "../../common/utils/jwt";
import { ROLES } from "../../common/constants/roles";
import {
  AuthResponse,
  AuthUserResponse,
  LoginInput,
  RegisterInput,
} from "./auth.types";

const sanitizeUser = (user: any): AuthUserResponse => ({
  id: user._id.toString(),
  firstName: user.firstName,
  lastName: user.lastName || "",
  email: user.email,
  role: user.role,
  isActive: user.isActive,
});

export const registerUser = async (
  payload: RegisterInput,
): Promise<AuthResponse> => {
  const { firstName, lastName, email, password } = payload;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new AppError("User already exists with this email", 409);
  }

  const hashedPassword = await hashPassword(password);

  const user = await User.create({
    firstName,
    lastName: lastName || "",
    email,
    password: hashedPassword,
    role: ROLES.BORROWER, // public signup always borrower
    isActive: true,
  });

  const token = signAccessToken({
    userId: user._id.toString(),
    email: user.email,
    role: user.role,
  });

  return {
    token,
    user: sanitizeUser(user),
  };
};

export const loginUser = async (payload: LoginInput): Promise<AuthResponse> => {
  const { email, password } = payload;

  const user = await User.findOne({ email }).select("+password");
  if (!user) {
    throw new AppError("Invalid email or password", 401);
  }

  if (!user.isActive) {
    throw new AppError("Your account is inactive", 403);
  }

  const isPasswordMatched = await comparePassword(password, user.password);
  if (!isPasswordMatched) {
    throw new AppError("Invalid email or password", 401);
  }

  user.lastLoginAt = new Date();
  await user.save();

  const token = signAccessToken({
    userId: user._id.toString(),
    email: user.email,
    role: user.role,
  });

  return {
    token,
    user: sanitizeUser(user),
  };
};

export const getCurrentUser = async (userId: string) => {
  const user = await User.findById(userId);
  if (!user) {
    throw new AppError("User not found", 404);
  }

  if (!user.isActive) {
    throw new AppError("Your account is inactive", 403);
  }

  return sanitizeUser(user);
};
