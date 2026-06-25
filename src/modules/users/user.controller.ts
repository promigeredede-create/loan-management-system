import { Request, Response } from "express";
import { asyncHandler } from "../../common/errors/async-handler";
import { sendResponse } from "../../common/utils/response";
import {
  createEmployeeUser,
  getMyProfile,
  getUserById,
  getUsers,
  updateUserStatus,
} from "./user.service";

export const getMyProfileController = asyncHandler(
  async (req: Request, res: Response) => {
    const result = await getMyProfile(req.user!.userId);

    return sendResponse({
      res,
      statusCode: 200,
      message: "Profile fetched successfully",
      data: result,
    });
  },
);

export const getUsersController = asyncHandler(
  async (req: Request, res: Response) => {
    const role = Array.isArray(req.query.role)
      ? req.query.role[0]
      : req.query.role;

    const result = await getUsers({
      role: typeof role === "string" ? role : undefined,
    });

    return sendResponse({
      res,
      statusCode: 200,
      message: "Users fetched successfully",
      data: result,
    });
  },
);

export const getUserByIdController = asyncHandler(
  async (req: Request, res: Response) => {
    const userId = Array.isArray(req.params.userId)
      ? req.params.userId[0]
      : req.params.userId;

    const result = await getUserById(userId);

    return sendResponse({
      res,
      statusCode: 200,
      message: "User fetched successfully",
      data: result,
    });
  },
);

export const createEmployeeUserController = asyncHandler(
  async (req: Request, res: Response) => {
    const result = await createEmployeeUser(req.body);

    return sendResponse({
      res,
      statusCode: 201,
      message: "Employee user created successfully",
      data: result,
    });
  },
);

export const updateUserStatusController = asyncHandler(
  async (req: Request, res: Response) => {
    const userId = Array.isArray(req.params.userId)
      ? req.params.userId[0]
      : req.params.userId;

    const result = await updateUserStatus(userId, req.body);

    return sendResponse({
      res,
      statusCode: 200,
      message: "User status updated successfully",
      data: result,
    });
  },
);
