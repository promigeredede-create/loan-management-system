import { ZodError, ZodObject } from "zod";
import { Request, Response, NextFunction } from "express";
import { AppError } from "../common/errors/app-error";

export const validateRequest = (schema: ZodObject<any>) => {
  return (req: Request, _res: Response, next: NextFunction) => {
    try {
      schema.parse({
        body: req.body,
        params: req.params,
        query: req.query,
      });

      next();
    } catch (error) {
      if (error instanceof ZodError) {
        const formattedErrors = error.issues.map((issue) => ({
          path: issue.path.join("."),
          message: issue.message,
        }));

        return next(new AppError("Validation failed", 400, formattedErrors));
      }

      next(error);
    }
  };
};
