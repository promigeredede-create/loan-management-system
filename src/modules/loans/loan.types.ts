export interface LoanResponse {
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

export interface LoanListQuery {
  status?: string;
}
