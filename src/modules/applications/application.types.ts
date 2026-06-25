export type EmploymentMode = "SALARIED" | "SELF_EMPLOYED" | "UNEMPLOYED";

export interface SavePersonalDetailsInput {
  fullName: string;
  pan: string;
  dateOfBirth: string;
  monthlySalary: number;
  employmentMode: EmploymentMode;
}

export interface SubmitApplicationInput {
  loanAmount: number;
  tenureDays: number;
}

export interface BreCheckResult {
  passed: boolean;
  reasons: string[];
}

export interface ApplicationResponse {
  id: string;
  borrowerId: string;
  fullName: string;
  pan: string;
  dateOfBirth: Date;
  monthlySalary: number;
  employmentMode: EmploymentMode;
  brePassed: boolean;
  breReasons: string[];
  salarySlipUrl?: string | null;
  salarySlipFileName?: string | null;
  salarySlipMimeType?: string | null;
  salarySlipSize?: number | null;
  loanNumber?: string | null;
  status: string;
  submittedAt?: Date | null;
  createdAt: Date;
  updatedAt: Date;
}
