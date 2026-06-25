import { Request, Response } from "express";
import { asyncHandler } from "../../../common/errors/async-handler";
import { sendResponse } from "../../../common/utils/response";
import { approveLoan, getAppliedLoans, rejectLoan } from "./sanction.service";

export const getAppliedLoansController = asyncHandler(
  async (_req: Request, res: Response) => {
    const result = await getAppliedLoans();

    return sendResponse({
      res,
      statusCode: 200,
      message: "Applied loans fetched successfully",
      data: result,
    });
  },
);

export const approveLoanController = asyncHandler(
  async (req: Request, res: Response) => {
    const loanId = Array.isArray(req.params.loanId)
      ? req.params.loanId[0]
      : req.params.loanId;

    const result = await approveLoan(loanId, req.user!.userId);

    return sendResponse({
      res,
      statusCode: 200,
      message: "Loan sanctioned successfully",
      data: result,
    });
  },
);

export const rejectLoanController = asyncHandler(
  async (req: Request, res: Response) => {
    const loanId = Array.isArray(req.params.loanId)
      ? req.params.loanId[0]
      : req.params.loanId;

    const result = await rejectLoan(
      loanId,
      req.user!.userId,
      req.body.rejectionReason,
    );

    return sendResponse({
      res,
      statusCode: 200,
      message: "Loan rejected successfully",
      data: result,
    });
  },
);
