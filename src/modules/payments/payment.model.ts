import { Schema, model, Document, Types } from "mongoose";

export interface IPayment extends Document {
  loanId: Types.ObjectId;
  borrowerId: Types.ObjectId;

  utrNumber: string;
  amount: number;
  paymentDate: Date;

  recordedBy: Types.ObjectId;

  createdAt: Date;
  updatedAt: Date;
}

const paymentSchema = new Schema<IPayment>(
  {
    loanId: {
      type: Schema.Types.ObjectId,
      ref: "Loan",
      required: true,
      index: true,
    },
    borrowerId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    utrNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true,
      index: true,
    },
    amount: {
      type: Number,
      required: true,
      min: 1,
    },
    paymentDate: {
      type: Date,
      required: true,
    },

    recordedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

paymentSchema.index({ loanId: 1, paymentDate: -1 });

export const Payment = model<IPayment>("Payment", paymentSchema);
