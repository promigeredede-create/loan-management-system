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

export const getSanctionedLoans = async (): Promise<
  DashboardLoanResponse[]
> => {
  const loans = await Loan.find({
    status: LOAN_STATUS.SANCTIONED,
  })
    .populate("borrowerId", "firstName lastName email")
    .sort({ sanctionedAt: -1, createdAt: -1 });

  return loans.map(mapDashboardLoan);
};

export const markLoanDisbursed = async (
  loanId: string,
  disbursedByUserId: string,
): Promise<DashboardLoanResponse> => {
  const loan = await Loan.findById(loanId).populate(
    "borrowerId",
    "firstName lastName email",
  );

  if (!loan) {
    throw new AppError("Loan not found", 404);
  }

  if (loan.status !== LOAN_STATUS.SANCTIONED) {
    throw new AppError("Only sanctioned loans can be disbursed", 400);
  }

  loan.status = LOAN_STATUS.DISBURSED;
  loan.disbursedBy = disbursedByUserId as any;
  loan.disbursedAt = new Date();

  await loan.save();

  return mapDashboardLoan(loan);
};
