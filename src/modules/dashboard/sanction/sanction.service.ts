import { Loan } from "../../loans/loan.model";
import { AppError } from "../../../common/errors/app-error";
import { LOAN_STATUS } from "../../../common/constants/loan-status";
import { DashboardLoanResponse } from "../dashboard.types";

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

export const getAppliedLoans = async (): Promise<DashboardLoanResponse[]> => {
  const loans = await Loan.find({
    status: LOAN_STATUS.APPLIED,
  })
    .populate("borrowerId", "firstName lastName email")
    .sort({ createdAt: -1 });

  return loans.map(mapDashboardLoan);
};

export const approveLoan = async (
  loanId: string,
  approvedByUserId: string,
): Promise<DashboardLoanResponse> => {
  const loan = await Loan.findById(loanId).populate(
    "borrowerId",
    "firstName lastName email",
  );

  if (!loan) {
    throw new AppError("Loan not found", 404);
  }

  if (loan.status !== LOAN_STATUS.APPLIED) {
    throw new AppError("Only applied loans can be sanctioned", 400);
  }

  loan.status = LOAN_STATUS.SANCTIONED;
  loan.sanctionedBy = approvedByUserId as any;
  loan.sanctionedAt = new Date();

  // clear any reject data if present
  loan.rejectedBy = null;
  loan.rejectedAt = null;
  loan.rejectionReason = null;

  await loan.save();

  return mapDashboardLoan(loan);
};

export const rejectLoan = async (
  loanId: string,
  rejectedByUserId: string,
  rejectionReason: string,
): Promise<DashboardLoanResponse> => {
  const loan = await Loan.findById(loanId).populate(
    "borrowerId",
    "firstName lastName email",
  );

  if (!loan) {
    throw new AppError("Loan not found", 404);
  }

  if (loan.status !== LOAN_STATUS.APPLIED) {
    throw new AppError("Only applied loans can be rejected", 400);
  }

  loan.status = LOAN_STATUS.REJECTED;
  loan.rejectedBy = rejectedByUserId as any;
  loan.rejectedAt = new Date();
  loan.rejectionReason = rejectionReason.trim();

  // clear sanction data
  loan.sanctionedBy = null;
  loan.sanctionedAt = null;

  await loan.save();

  return mapDashboardLoan(loan);
};
