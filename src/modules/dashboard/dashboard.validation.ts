import { z } from "zod";

export const loanIdParamSchema = z.object({
  params: z.object({
    loanId: z
      .string()
      .trim()
      .regex(/^[a-fA-F0-9]{24}$/, "Invalid loan id"),
  }),
});

export const rejectLoanSchema = z.object({
  params: z.object({
    loanId: z
      .string()
      .trim()
      .regex(/^[a-fA-F0-9]{24}$/, "Invalid loan id"),
  }),
  body: z.object({
    rejectionReason: z
      .string()
      .trim()
      .min(3, "Rejection reason is required")
      .max(500, "Rejection reason cannot exceed 500 characters"),
  }),
});
