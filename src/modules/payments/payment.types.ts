export interface CreatePaymentInput {
  loanId: string;
  utrNumber: string;
  amount: number;
  paymentDate: string;
}

export interface PaymentResponse {
  id: string;
  loanId: string;
  borrowerId: string;
  utrNumber: string;
  amount: number;
  paymentDate: Date;
  recordedBy: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreatePaymentResult {
  payment: PaymentResponse;
  loan: {
    id: string;
    loanNumber: string;
    status: string;
    totalRepayment: number;
    totalPaid: number;
    outstandingAmount: number;
    closedAt?: Date | null;
  };
}
