import { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";
import mongoose from "mongoose";
import multer from "multer";
import { AppError } from "../common/errors/app-error";

export const notFoundHandler = (
  req: Request,
  res: Response,
  _next: NextFunction,
) => {
  return res.status(404).json({
    success: false,
    message: `Route not found: ${req.originalUrl}`,
  });
};

export const globalErrorHandler = (
  error: any,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  let statusCode = 500;
  let message = "Internal server error";
  let details: unknown = null;

  if (error instanceof AppError) {
    statusCode = error.statusCode;
    message = error.message;
    details = error.details ?? null;
  } else if (error instanceof ZodError) {
    statusCode = 400;
    message = "Validation failed";
    details = error.issues.map((issue) => ({
      path: issue.path.join("."),
      message: issue.message,
    }));
  } else if (error instanceof multer.MulterError) {
    statusCode = 400;

    if (error.code === "LIMIT_FILE_SIZE") {
      message = "File size exceeds 5 MB limit";
    } else {
      message = error.message;
    }
  } else if (error instanceof mongoose.Error.CastError) {
    statusCode = 400;
    message = "Invalid resource id";
  } else if (error?.code === 11000) {
    statusCode = 409;
    const duplicateField = Object.keys(error.keyValue || {})[0];
    message = `${duplicateField || "Field"} already exists`;
    details = error.keyValue ?? null;
  } else if (error instanceof Error) {
    message = error.message || message;
  }

  return res.status(statusCode).json({
    success: false,
    message,
    details,
    ...(process.env.NODE_ENV !== "production" && { stack: error.stack }),
  });
};
