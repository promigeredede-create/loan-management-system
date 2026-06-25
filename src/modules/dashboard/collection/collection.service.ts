import { Loan } from "../../loans/loan.model";
import { LOAN_STATUS } from "../../../common/constants/loan-status";
import { DashboardLoanResponse } from "../dashboard.types";
import {
  createPayment,
  getPaymentsByLoanId,
} from "../../payments/payment.service";
import {
  CreatePaymentInput,
  CreatePaymentResult,
  PaymentResponse,
} from "../../payments/payment.types";

const mapDashboardLoan = (loan: any): DashboardLoanResponse => ({
  id: loan._id.toString(),
  borrowerId:
    loan.borrowerId?._id?.toString?.() ?? loan.borrowerId?.toString?.() ?? "",
  applicationId:
    loan.applicationId?._id?.toString?.() ??
    loan.applicationId?.toString?.() ??
    "",
  loanNumber: loan.loanNumber,
  amount: loan.amount,
  tenureDays: loan.tenureDays,
  interestRate: loan.interestRate,
  simpleInterest: loan.simpleInterest,
  totalRepayment: loan.totalRepayment,
  status: loan.status,
  borrowerName: loan.borrowerId
    ? `${loan.borrowerId.firstName ?? ""} ${loan.borrowerId.lastName ?? ""}`.trim()
    : "",
  borrowerEmail: loan.borrowerId?.email ?? "",
  sanctionedBy: loan.sanctionedBy?.toString?.() ?? null,
  sanctionedAt: loan.sanctionedAt ?? null,
  rejectedBy: loan.rejectedBy?.toString?.() ?? null,
  rejectedAt: loan.rejectedAt ?? null,
  rejectionReason: loan.rejectionReason ?? null,
  disbursedBy: loan.disbursedBy?.toString?.() ?? null,
  disbursedAt: loan.disbursedAt ?? null,
  totalPaid: loan.totalPaid,
  outstandingAmount: loan.outstandingAmount,
  closedAt: loan.closedAt ?? null,
  createdAt: loan.createdAt,
  updatedAt: loan.updatedAt,
});

export const getDisbursedLoansForCollection = async (): Promise<
  DashboardLoanResponse[]
> => {
  const loans = await Loan.find({
    status: LOAN_STATUS.DISBURSED,
  })
    .populate("borrowerId", "firstName lastName email")
    .sort({ disbursedAt: -1, createdAt: -1 });

  return loans.map(mapDashboardLoan);
};

export const getLoanPaymentsForCollection = async (
  loanId: string,
): Promise<PaymentResponse[]> => {
  return getPaymentsByLoanId(loanId);
};

export const addPaymentForCollection = async (
  recordedByUserId: string,
  payload: CreatePaymentInput,
): Promise<CreatePaymentResult> => {
  return createPayment(recordedByUserId, payload);
};
