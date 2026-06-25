import { z } from "zod";
import { ROLES } from "../../common/constants/roles";

export const getUsersQuerySchema = z.object({
  query: z.object({
    role: z
      .enum([
        ROLES.ADMIN,
        ROLES.SALES,
        ROLES.SANCTION,
        ROLES.DISBURSEMENT,
        ROLES.COLLECTION,
        ROLES.BORROWER,
      ])
      .optional(),
  }),
});

export const userIdParamSchema = z.object({
  params: z.object({
    userId: z
      .string()
      .trim()
      .regex(/^[a-fA-F0-9]{24}$/, "Invalid user id"),
  }),
});

export const createEmployeeSchema = z.object({
  body: z.object({
    firstName: z
      .string()
      .trim()
      .min(2, "First name must be at least 2 characters")
      .max(50, "First name cannot exceed 50 characters"),

    lastName: z
      .string()
      .trim()
      .max(50, "Last name cannot exceed 50 characters")
      .optional()
      .or(z.literal("")),

    email: z.string().trim().toLowerCase().email("Invalid email address"),

    password: z
      .string()
      .min(6, "Password must be at least 6 characters")
      .max(100, "Password cannot exceed 100 characters"),

    role: z.enum([
      ROLES.ADMIN,
      ROLES.SALES,
      ROLES.SANCTION,
      ROLES.DISBURSEMENT,
      ROLES.COLLECTION,
    ]),
  }),
});

export const updateUserStatusSchema = z.object({
  params: z.object({
    userId: z
      .string()
      .trim()
      .regex(/^[a-fA-F0-9]{24}$/, "Invalid user id"),
  }),
  body: z.object({
    isActive: z.boolean(),
  }),
});
