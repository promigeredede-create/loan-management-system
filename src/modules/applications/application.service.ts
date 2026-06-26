import { Types } from "mongoose";
import { Application } from "./application.model";
import {
  ApplicationResponse,
  SavePersonalDetailsInput,
  SubmitApplicationInput,
} from "./application.types";
import { runBREChecks } from "./bre.service";
import { APPLICATION_STATUS } from "../../common/constants/application-status";
import { AppError } from "../../common/errors/app-error";
import { Loan } from "../loans/loan.model";
import { LOAN_STATUS } from "../../common/constants/loan-status";
import { calculateLoanDetails } from "../../common/utils/loan-calculator";

const mapApplicationResponse = (application: any): ApplicationResponse => ({
  id: application._id.toString(),
  borrowerId: application.borrowerId.toString(),
  fullName: application.fullName,
  pan: application.pan,
  dateOfBirth: application.dateOfBirth,
  monthlySalary: application.monthlySalary,
  employmentMode: application.employmentMode,
  brePassed: application.brePassed,
  breReasons: application.breReasons,
  salarySlipUrl: application.salarySlipUrl ?? null,
  salarySlipFileName: application.salarySlipFileName ?? null,
  salarySlipMimeType: application.salarySlipMimeType ?? null,
  salarySlipSize: application.salarySlipSize ?? null,
  loanNumber: application.loanNumber ?? null,
  status: application.status,
  submittedAt: application.submittedAt ?? null,
  createdAt: application.createdAt,
  updatedAt: application.updatedAt,
});

const generateLoanNumber = (): string => {
  const timestamp = Date.now().toString().slice(-6);
  const random = Math.floor(100 + Math.random() * 900);
  return `LN${timestamp}${random}`;
};

const getActiveApplicationForBorrower = async (borrowerId: string) => {
  const application = await Application.findOne({
    borrowerId: new Types.ObjectId(borrowerId),
    status: {
      $in: [
        APPLICATION_STATUS.DRAFT,
        APPLICATION_STATUS.BRE_FAILED,
        APPLICATION_STATUS.BRE_PASSED,
        APPLICATION_STATUS.SUBMITTED,
      ],
    },
  }).sort({ createdAt: -1 });

  if (!application) {
    return null;
  }

  // Draft / BRE applications are always active
  if (application.status !== APPLICATION_STATUS.SUBMITTED) {
    return application;
  }

  // Submitted application is active only while its loan is not closed
  if (!application.loanNumber) {
    return application;
  }

  const loan = await Loan.findOne({
    loanNumber: application.loanNumber,
  }).select("status");

  if (!loan) {
    return application;
  }

  if (loan.status === LOAN_STATUS.CLOSED) {
    return null;
  }

  return application;
};

export const savePersonalDetails = async (
  borrowerId: string,
  payload: SavePersonalDetailsInput,
): Promise<ApplicationResponse> => {
  const breResult = runBREChecks(payload);

  let application = await getActiveApplicationForBorrower(borrowerId);

  if (!application) {
    application = await Application.create({
      borrowerId,
      fullName: payload.fullName,
      pan: payload.pan.toUpperCase(),
      dateOfBirth: new Date(payload.dateOfBirth),
      monthlySalary: payload.monthlySalary,
      employmentMode: payload.employmentMode,
      brePassed: breResult.passed,
      breReasons: breResult.reasons,
      loanNumber: null,
      status: breResult.passed
        ? APPLICATION_STATUS.BRE_PASSED
        : APPLICATION_STATUS.BRE_FAILED,
    });
  } else {
    application.fullName = payload.fullName;
    application.pan = payload.pan.toUpperCase();
    application.dateOfBirth = new Date(payload.dateOfBirth);
    application.monthlySalary = payload.monthlySalary;
    application.employmentMode = payload.employmentMode;
    application.brePassed = breResult.passed;
    application.breReasons = breResult.reasons;

    // if user edits details and BRE fails again, loan reference should not exist
    if (!breResult.passed) {
      application.loanNumber = null;
    }

    application.status = breResult.passed
      ? APPLICATION_STATUS.BRE_PASSED
      : APPLICATION_STATUS.BRE_FAILED;

    await application.save();
  }

  return mapApplicationResponse(application);
};

export const uploadSalarySlip = async (
  borrowerId: string,
  file: Express.Multer.File,
): Promise<ApplicationResponse> => {
  if (!file) {
    throw new AppError("Salary slip file is required", 400);
  }

  const application = await getActiveApplicationForBorrower(borrowerId);

  if (!application) {
    throw new AppError(
      "No active application found. Please complete personal details first.",
      400,
    );
  }

  application.salarySlipUrl = `/uploads/salary-slips/${file.filename}`;
  application.salarySlipFileName = file.originalname;
  application.salarySlipMimeType = file.mimetype;
  application.salarySlipSize = file.size;

  await application.save();

  return mapApplicationResponse(application);
};

export const submitApplication = async (
  borrowerId: string,
  payload: SubmitApplicationInput,
): Promise<{
  application: ApplicationResponse;
  loan: {
    id: string;
    loanNumber: string;
    amount: number;
    tenureDays: number;
    interestRate: number;
    simpleInterest: number;
    totalRepayment: number;
    status: string;
  };
}> => {
  const application = await getActiveApplicationForBorrower(borrowerId);

  if (!application) {
    throw new AppError(
      "No active application found. Please complete personal details first.",
      400,
    );
  }

  if (!application.brePassed) {
    throw new AppError(
      "Application cannot be submitted because BRE checks have failed",
      400,
    );
  }

  if (!application.salarySlipUrl) {
    throw new AppError(
      "Please upload salary slip before submitting application",
      400,
    );
  }

  // if already linked with a loan somehow, block resubmission
  if (application.loanNumber) {
    throw new AppError("Loan already exists for this application", 409);
  }

  const interestRate = 12;
  const { simpleInterest, totalRepayment } = calculateLoanDetails(
    payload.loanAmount,
    payload.tenureDays,
    interestRate,
  );

  const loanNumber = generateLoanNumber();

  const loan = await Loan.create({
    borrowerId,
    applicationId: application._id,
    loanNumber,
    amount: payload.loanAmount,
    tenureDays: payload.tenureDays,
    interestRate,
    simpleInterest,
    totalRepayment,
    status: LOAN_STATUS.APPLIED,
    totalPaid: 0,
    outstandingAmount: totalRepayment,
  });

  application.loanNumber = loan.loanNumber;
  application.status = APPLICATION_STATUS.SUBMITTED;
  application.submittedAt = new Date();

  await application.save();

  return {
    application: mapApplicationResponse(application),
    loan: {
      id: loan._id.toString(),
      loanNumber: loan.loanNumber,
      amount: loan.amount,
      tenureDays: loan.tenureDays,
      interestRate: loan.interestRate,
      simpleInterest: loan.simpleInterest,
      totalRepayment: loan.totalRepayment,
      status: loan.status,
    },
  };
};

export const getMyLatestApplication = async (
  borrowerId: string,
): Promise<ApplicationResponse | null> => {
  const application = await Application.findOne({
    borrowerId: new Types.ObjectId(borrowerId),
  }).sort({ createdAt: -1 });

  if (!application) return null;

  return mapApplicationResponse(application);
};

export const getMyApplicationById = async (
  borrowerId: string,
  applicationId: string,
): Promise<ApplicationResponse> => {
  const application = await Application.findOne({
    _id: applicationId,
    borrowerId: new Types.ObjectId(borrowerId),
  });

  if (!application) {
    throw new AppError("Application not found", 404);
  }

  return mapApplicationResponse(application);
};
