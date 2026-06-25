import { z } from "zod";

export const savePersonalDetailsSchema = z.object({
  body: z.object({
    fullName: z
      .string()
      .trim()
      .min(2, "Full name must be at least 2 characters")
      .max(100, "Full name cannot exceed 100 characters"),

    pan: z
      .string()
      .trim()
      .toUpperCase()
      .length(10, "PAN must be exactly 10 characters"),

    dateOfBirth: z
      .string()
      .refine((value) => !Number.isNaN(Date.parse(value)), {
        message: "Invalid date of birth",
      }),

    monthlySalary: z
      .number({ error: "Monthly salary must be a number" })
      .min(0, "Monthly salary cannot be negative"),

    employmentMode: z.enum(["SALARIED", "SELF_EMPLOYED", "UNEMPLOYED"]),
  }),
});

export const submitApplicationSchema = z.object({
  body: z.object({
    loanAmount: z
      .number({ error: "Loan amount must be a number" })
      .min(50000, "Loan amount must be at least 50000")
      .max(500000, "Loan amount cannot exceed 500000"),

    tenureDays: z
      .number({ error: "Tenure must be a number" })
      .min(30, "Tenure must be at least 30 days")
      .max(365, "Tenure cannot exceed 365 days"),
  }),
});

export const applicationIdParamSchema = z.object({
  params: z.object({
    applicationId: z.string().trim().min(1, "Application id is required"),
  }),
});
