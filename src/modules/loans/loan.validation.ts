import { z } from "zod";
import { LOAN_STATUS } from "../../common/constants/loan-status";

export const loanIdParamSchema = z.object({
  params: z.object({
    loanId: z
      .string()
      .trim()
      .regex(/^[a-fA-F0-9]{24}$/, "Invalid loan id"),
  }),
});

export const loanNumberParamSchema = z.object({
  params: z.object({
    loanNumber: z.string().trim().min(1, "Loan number is required"),
  }),
});

export const getMyLoansQuerySchema = z.object({
  query: z.object({
    status: z
      .enum([
        LOAN_STATUS.APPLIED,
        LOAN_STATUS.REJECTED,
        LOAN_STATUS.SANCTIONED,
        LOAN_STATUS.DISBURSED,
        LOAN_STATUS.CLOSED,
      ])
      .optional(),
  }),
});
