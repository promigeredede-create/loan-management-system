import { Request, Response } from "express";
import { asyncHandler } from "../../common/errors/async-handler";
import { sendResponse } from "../../common/utils/response";
import { getCurrentUser, loginUser, registerUser } from "./auth.service";

export const register = asyncHandler(async (req: Request, res: Response) => {
  const result = await registerUser(req.body);

  return sendResponse({
    res,
    statusCode: 201,
    message: "Registration successful",
    data: result,
  });
});

export const login = asyncHandler(async (req: Request, res: Response) => {
  const result = await loginUser(req.body);

  return sendResponse({
    res,
    statusCode: 200,
    message: "Login successful",
    data: result,
  });
});

export const me = asyncHandler(async (req: Request, res: Response) => {
  const user = await getCurrentUser(req.user!.userId);

  return sendResponse({
    res,
    statusCode: 200,
    message: "User fetched successfully",
    data: user,
  });
});
