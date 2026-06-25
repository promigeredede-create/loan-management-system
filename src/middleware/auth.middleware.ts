import { Request, Response, NextFunction } from "express";
import { AppError } from "../common/errors/app-error";
import { verifyAccessToken } from "../common/utils/jwt";
import { User } from "../modules/users/user.model";

export const authenticate = async (
  req: Request,
  _res: Response,
  next: NextFunction,
) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return next(new AppError("Unauthorized: token missing", 401));
    }

    const token = authHeader.split(" ")[1];
    if (!token) {
      return next(new AppError("Unauthorized: token missing", 401));
    }

    const decoded = verifyAccessToken(token);

    const user = await User.findById(decoded.userId);
    if (!user) {
      return next(new AppError("Unauthorized: user not found", 401));
    }

    if (!user.isActive) {
      return next(new AppError("Your account is inactive", 403));
    }

    req.user = {
      userId: user._id.toString(),
      email: user.email,
      role: user.role,
    };

    next();
  } catch (error: any) {
    return next(new AppError("Unauthorized: invalid or expired token", 401));
  }
};
