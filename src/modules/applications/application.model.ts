import { Schema, model, Document, Types } from "mongoose";
import { APPLICATION_STATUS } from "../../common/constants/application-status";

export type EmploymentMode = "SALARIED" | "SELF_EMPLOYED" | "UNEMPLOYED";

export interface IApplication extends Document {
  borrowerId: Types.ObjectId;

  // Personal details
  fullName: string;
  pan: string;
  dateOfBirth: Date;
  monthlySalary: number;
  employmentMode: EmploymentMode;

  // BRE result
  brePassed: boolean;
  breReasons: string[];

  // Salary slip
  salarySlipUrl?: string | null;
  salarySlipFileName?: string | null;
  salarySlipMimeType?: string | null;
  salarySlipSize?: number | null;

  // Linked loan reference
  loanNumber?: string | null;

  // Application stage
  status: string;
  submittedAt?: Date | null;

  createdAt: Date;
  updatedAt: Date;
}

const applicationSchema = new Schema<IApplication>(
  {
    borrowerId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    fullName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    pan: {
      type: String,
      required: true,
      trim: true,
      uppercase: true,
      maxlength: 10,
      index: true,
    },
    dateOfBirth: {
      type: Date,
      required: true,
    },
    monthlySalary: {
      type: Number,
      required: true,
      min: 0,
    },
    employmentMode: {
      type: String,
      enum: ["SALARIED", "SELF_EMPLOYED", "UNEMPLOYED"],
      required: true,
    },

    brePassed: {
      type: Boolean,
      default: false,
      index: true,
    },
    breReasons: {
      type: [String],
      default: [],
    },

    salarySlipUrl: {
      type: String,
      default: null,
      trim: true,
    },
    salarySlipFileName: {
      type: String,
      default: null,
      trim: true,
    },
    salarySlipMimeType: {
      type: String,
      default: null,
      trim: true,
    },
    salarySlipSize: {
      type: Number,
      default: null,
    },

    loanNumber: {
      type: String,
      default: null,
      trim: true,
      index: true,
    },

    status: {
      type: String,
      enum: Object.values(APPLICATION_STATUS),
      default: APPLICATION_STATUS.DRAFT,
      required: true,
      index: true,
    },

    submittedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

applicationSchema.index({ borrowerId: 1, createdAt: -1 });

export const Application = model<IApplication>(
  "Application",
  applicationSchema,
);
