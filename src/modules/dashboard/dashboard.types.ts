export interface SalesLeadResponse {
  borrowerId: string;
  firstName: string;
  lastName?: string;
  email: string;
  isActive: boolean;
  createdAt: Date;
}

export interface InProgressApplicationResponse {
  applicationId: string;
  borrowerId: string;
  fullName: string;
  email?: string;
  pan: string;
  monthlySalary: number;
  employmentMode: string;
  brePassed: boolean;
  breReasons: string[];
  status: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface DashboardLoanResponse {
  id: string;
  borrowerId: string;
  applicationId: string;
  loanNumber: string;
  amount: number;
  tenureDays: number;
  interestRate: number;
  simpleInterest: number;
  totalRepayment: number;
  status: string;
  borrowerName?: string;
  borrowerEmail?: string;

  sanctionedBy?: string | null;
  sanctionedAt?: Date | null;
  rejectedBy?: string | null;
  rejectedAt?: Date | null;
  rejectionReason?: string | null;
  disbursedBy?: string | null;
  disbursedAt?: Date | null;

  totalPaid: number;
  outstandingAmount: number;
  closedAt?: Date | null;

  createdAt: Date;
  updatedAt: Date;
}

export interface RejectLoanInput {
  rejectionReason: string;
}
