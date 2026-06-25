import { User } from "../../users/user.model";
import { Application } from "../../applications/application.model";
import { Loan } from "../../loans/loan.model";
import {
  InProgressApplicationResponse,
  SalesLeadResponse,
} from "../dashboard.types";
import { ROLES } from "../../../common/constants/roles";
import { APPLICATION_STATUS } from "../../../common/constants/application-status";

export const getSalesLeads = async (): Promise<SalesLeadResponse[]> => {
  const borrowers = await User.find({
    role: ROLES.BORROWER,
    isActive: true,
  }).sort({ createdAt: -1 });

  if (!borrowers.length) return [];

  const borrowerIds = borrowers.map((b) => b._id);

  const loans = await Loan.find({
    borrowerId: { $in: borrowerIds },
  }).select("borrowerId");

  const borrowerIdsWithLoans = new Set(
    loans.map((loan) => loan.borrowerId.toString()),
  );

  return borrowers
    .filter((borrower) => !borrowerIdsWithLoans.has(borrower._id.toString()))
    .map((borrower) => ({
      borrowerId: borrower._id.toString(),
      firstName: borrower.firstName,
      lastName: borrower.lastName ?? "",
      email: borrower.email,
      isActive: borrower.isActive,
      createdAt: borrower.createdAt,
    }));
};

export const getInProgressApplications = async (): Promise<
  InProgressApplicationResponse[]
> => {
  const applications = await Application.find({
    status: {
      $in: [
        APPLICATION_STATUS.DRAFT,
        APPLICATION_STATUS.BRE_FAILED,
        APPLICATION_STATUS.BRE_PASSED,
      ],
    },
  })
    .populate("borrowerId", "firstName lastName email")
    .sort({ createdAt: -1 });

  return applications.map((application: any) => ({
    applicationId: application._id.toString(),
    borrowerId: application.borrowerId?._id?.toString?.() ?? "",
    fullName: application.fullName,
    email: application.borrowerId?.email ?? "",
    pan: application.pan,
    monthlySalary: application.monthlySalary,
    employmentMode: application.employmentMode,
    brePassed: application.brePassed,
    breReasons: application.breReasons,
    status: application.status,
    createdAt: application.createdAt,
    updatedAt: application.updatedAt,
  }));
};
