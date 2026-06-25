import { Request, Response } from "express";
import { asyncHandler } from "../../../common/errors/async-handler";
import { sendResponse } from "../../../common/utils/response";
import { getSanctionedLoans, markLoanDisbursed } from "./disbursement.service";

export const getSanctionedLoansController = asyncHandler(
  async (_req: Request, res: Response) => {
    const result = await getSanctionedLoans();

    return sendResponse({
      res,
      statusCode: 200,
      message: "Sanctioned loans fetched successfully",
      data: result,
    });
  },
);

export const markLoanDisbursedController = asyncHandler(
  async (req: Request, res: Response) => {
    const loanId = Array.isArray(req.params.loanId)
      ? req.params.loanId[0]
      : req.params.loanId;

    const result = await markLoanDisbursed(loanId, req.user!.userId);

    return sendResponse({
      res,
      statusCode: 200,
      message: "Loan disbursed successfully",
      data: result,
    });
  },
);
