import { Types } from "mongoose";
import { Payment } from "./payment.model";
import { AppError } from "../../common/errors/app-error";
import {
  CreatePaymentInput,
  CreatePaymentResult,
  PaymentResponse,
} from "./payment.types";
import { Loan } from "../loans/loan.model";
import { LOAN_STATUS } from "../../common/constants/loan-status";

const mapPaymentResponse = (payment: any): PaymentResponse => ({
  id: payment._id.toString(),
  loanId: payment.loanId?.toString?.() ?? payment.loanId,
  borrowerId: payment.borrowerId?.toString?.() ?? payment.borrowerId,
  utrNumber: payment.utrNumber,
  amount: payment.amount,
  paymentDate: payment.paymentDate,
  recordedBy: payment.recordedBy?.toString?.() ?? payment.recordedBy,
  createdAt: payment.createdAt,
  updatedAt: payment.updatedAt,
});

export const createPayment = async (
  recordedByUserId: string,
  payload: CreatePaymentInput,
): Promise<CreatePaymentResult> => {
  const { loanId, utrNumber, amount, paymentDate } = payload;

  const loan = await Loan.findById(loanId);
  if (!loan) {
    throw new AppError("Loan not found", 404);
  }

  if (loan.status !== LOAN_STATUS.DISBURSED) {
    throw new AppError("Payment can only be recorded for disbursed loans", 400);
  }

  const existingPayment = await Payment.findOne({
    utrNumber: utrNumber.trim().toUpperCase(),
  });

  if (existingPayment) {
    throw new AppError("UTR number already exists", 409);
  }

  if (amount <= 0) {
    throw new AppError("Payment amount must be greater than 0", 400);
  }

  if (amount > loan.outstandingAmount) {
    throw new AppError("Payment amount cannot exceed outstanding amount", 400);
  }

  const payment = await Payment.create({
    loanId: loan._id,
    borrowerId: loan.borrowerId,
    utrNumber: utrNumber.trim().toUpperCase(),
    amount,
    paymentDate: new Date(paymentDate),
    recordedBy: new Types.ObjectId(recordedByUserId),
  });

  loan.totalPaid = Number((loan.totalPaid + amount).toFixed(2));
  loan.outstandingAmount = Number(
    Math.max(loan.totalRepayment - loan.totalPaid, 0).toFixed(2),
  );

  if (loan.outstandingAmount <= 0) {
    loan.status = LOAN_STATUS.CLOSED;
    loan.closedAt = new Date();
  }

  await loan.save();

  return {
    payment: mapPaymentResponse(payment),
    loan: {
      id: loan._id.toString(),
      loanNumber: loan.loanNumber,
      status: loan.status,
      totalRepayment: loan.totalRepayment,
      totalPaid: loan.totalPaid,
      outstandingAmount: loan.outstandingAmount,
      closedAt: loan.closedAt ?? null,
    },
  };
};

export const getPaymentsByLoanId = async (
  loanId: string,
): Promise<PaymentResponse[]> => {
  const loan = await Loan.findById(loanId);
  if (!loan) {
    throw new AppError("Loan not found", 404);
  }

  const payments = await Payment.find({
    loanId: new Types.ObjectId(loanId),
  }).sort({ paymentDate: -1, createdAt: -1 });

  return payments.map(mapPaymentResponse);
};

export const getPaymentById = async (
  paymentId: string,
): Promise<PaymentResponse> => {
  const payment = await Payment.findById(paymentId);

  if (!payment) {
    throw new AppError("Payment not found", 404);
  }

  return mapPaymentResponse(payment);
};
