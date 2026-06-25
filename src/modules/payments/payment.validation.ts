import { z } from "zod";

export const createPaymentSchema = z.object({
  body: z.object({
    loanId: z
      .string()
      .trim()
      .regex(/^[a-fA-F0-9]{24}$/, "Invalid loan id"),

    utrNumber: z
      .string()
      .trim()
      .min(3, "UTR number is required")
      .max(100, "UTR number is too long"),

    amount: z
      .number({ error: "Amount must be a number" })
      .positive("Payment amount must be greater than 0"),

    paymentDate: z
      .string()
      .refine((value) => !Number.isNaN(Date.parse(value)), {
        message: "Invalid payment date",
      }),
  }),
});

export const paymentIdParamSchema = z.object({
  params: z.object({
    paymentId: z
      .string()
      .trim()
      .regex(/^[a-fA-F0-9]{24}$/, "Invalid payment id"),
  }),
});

export const loanIdParamSchema = z.object({
  params: z.object({
    loanId: z
      .string()
      .trim()
      .regex(/^[a-fA-F0-9]{24}$/, "Invalid loan id"),
  }),
});
