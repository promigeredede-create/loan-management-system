import { Schema, model, Document, Types } from "mongoose";
import { LOAN_STATUS } from "../../common/constants/loan-status";

export interface ILoan extends Document {
  borrowerId: Types.ObjectId;
  applicationId: Types.ObjectId;

  // Loan config
  loanNumber: string;
  amount: number;
  tenureDays: number;
  interestRate: number; // fixed 12 for this assignment
  simpleInterest: number;
  totalRepayment: number;

  // Loan lifecycle
  status: string;

  // Sanction / rejection
  sanctionedBy?: Types.ObjectId | null;
  sanctionedAt?: Date | null;
  rejectedBy?: Types.ObjectId | null;
  rejectedAt?: Date | null;
  rejectionReason?: string | null;

  // Disbursement
  disbursedBy?: Types.ObjectId | null;
  disbursedAt?: Date | null;

  // Repayment tracking
  totalPaid: number;
  outstandingAmount: number;
  closedAt?: Date | null;

  createdAt: Date;
  updatedAt: Date;
}

const loanSchema = new Schema<ILoan>(
  {
    borrowerId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    applicationId: {
      type: Schema.Types.ObjectId,
      ref: "Application",
      required: true,
      unique: true, // one application -> one loan
      index: true,
    },

    loanNumber: {
      type: String,
      required: true,
      unique: true,
      index: true,
      trim: true,
    },

    amount: {
      type: Number,
      required: true,
      min: 50000,
      max: 500000,
    },
    tenureDays: {
      type: Number,
      required: true,
      min: 30,
      max: 365,
    },
    interestRate: {
      type: Number,
      required: true,
      default: 12,
      min: 0,
    },
    simpleInterest: {
      type: Number,
      required: true,
      min: 0,
    },
    totalRepayment: {
      type: Number,
      required: true,
      min: 0,
    },

    status: {
      type: String,
      enum: Object.values(LOAN_STATUS),
      required: true,
      default: LOAN_STATUS.APPLIED,
      index: true,
    },

    sanctionedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    sanctionedAt: {
      type: Date,
      default: null,
    },

    rejectedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    rejectedAt: {
      type: Date,
      default: null,
    },
    rejectionReason: {
      type: String,
      default: null,
      trim: true,
      maxlength: 500,
    },

    disbursedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    disbursedAt: {
      type: Date,
      default: null,
    },

    totalPaid: {
      type: Number,
      default: 0,
      min: 0,
    },
    outstandingAmount: {
      type: Number,
      required: true,
      min: 0,
    },

    closedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

loanSchema.index({ borrowerId: 1, status: 1 });
loanSchema.index({ status: 1, createdAt: -1 });

export const Loan = model<ILoan>("Loan", loanSchema);
