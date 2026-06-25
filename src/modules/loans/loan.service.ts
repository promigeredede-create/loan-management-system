import { Types } from "mongoose";
import { Loan } from "./loan.model";
import { AppError } from "../../common/errors/app-error";
import { LoanListQuery, LoanResponse } from "./loan.types";

const mapLoanResponse = (loan: any): LoanResponse => ({
  id: loan._id.toString(),
  borrowerId: loan.borrowerId?.toString?.() ?? loan.borrowerId,
  applicationId: loan.applicationId?.toString?.() ?? loan.applicationId,

  loanNumber: loan.loanNumber,
  amount: loan.amount,
  tenureDays: loan.tenureDays,
  interestRate: loan.interestRate,
  simpleInterest: loan.simpleInterest,
  totalRepayment: loan.totalRepayment,

  status: loan.status,

  sanctionedBy: loan.sanctionedBy ? loan.sanctionedBy.toString() : null,
  sanctionedAt: loan.sanctionedAt ?? null,

  rejectedBy: loan.rejectedBy ? loan.rejectedBy.toString() : null,
  rejectedAt: loan.rejectedAt ?? null,
  rejectionReason: loan.rejectionReason ?? null,

  disbursedBy: loan.disbursedBy ? loan.disbursedBy.toString() : null,
  disbursedAt: loan.disbursedAt ?? null,

  totalPaid: loan.totalPaid,
  outstandingAmount: loan.outstandingAmount,
  closedAt: loan.closedAt ?? null,

  createdAt: loan.createdAt,
  updatedAt: loan.updatedAt,
});

/**
 * Internal helper - fetch loan by Mongo _id
 */
export const getLoanDocumentById = async (loanId: string) => {
  const loan = await Loan.findById(loanId);
  if (!loan) {
    throw new AppError("Loan not found", 404);
  }
  return loan;
};

/**
 * Internal helper - fetch loan by loan number
 */
export const getLoanDocumentByLoanNumber = async (loanNumber: string) => {
  const loan = await Loan.findOne({ loanNumber: loanNumber.trim() });
  if (!loan) {
    throw new AppError("Loan not found", 404);
  }
  return loan;
};

/**
 * Borrower - get all own loans
 */
export const getMyLoans = async (
  borrowerId: string,
  query: LoanListQuery,
): Promise<LoanResponse[]> => {
  const filter: Record<string, unknown> = {
    borrowerId: new Types.ObjectId(borrowerId),
  };

  if (query.status) {
    filter.status = query.status;
  }

  const loans = await Loan.find(filter).sort({ createdAt: -1 });

  return loans.map(mapLoanResponse);
};

/**
 * Borrower - get own loan by loan _id
 */
export const getMyLoanById = async (
  borrowerId: string,
  loanId: string,
): Promise<LoanResponse> => {
  const loan = await Loan.findOne({
    _id: loanId,
    borrowerId: new Types.ObjectId(borrowerId),
  });

  if (!loan) {
    throw new AppError("Loan not found", 404);
  }

  return mapLoanResponse(loan);
};

/**
 * Borrower - get own loan by loan number
 */
export const getMyLoanByLoanNumber = async (
  borrowerId: string,
  loanNumber: string,
): Promise<LoanResponse> => {
  const loan = await Loan.findOne({
    loanNumber: loanNumber.trim(),
    borrowerId: new Types.ObjectId(borrowerId),
  });

  if (!loan) {
    throw new AppError("Loan not found", 404);
  }

  return mapLoanResponse(loan);
};

/**
 * Generic loan detail by id (for future internal dashboard use)
 */
export const getLoanById = async (loanId: string): Promise<LoanResponse> => {
  const loan = await getLoanDocumentById(loanId);
  return mapLoanResponse(loan);
};

/**
 * Generic loan detail by loan number (for future internal dashboard use)
 */
export const getLoanByLoanNumber = async (
  loanNumber: string,
): Promise<LoanResponse> => {
  const loan = await getLoanDocumentByLoanNumber(loanNumber);
  return mapLoanResponse(loan);
};
