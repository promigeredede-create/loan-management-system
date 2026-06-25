import { Request, Response } from "express";
import { asyncHandler } from "../../common/errors/async-handler";
import { sendResponse } from "../../common/utils/response";
import {
  getMyLoanById,
  getMyLoanByLoanNumber,
  getMyLoans,
} from "./loan.service";

export const getMyLoansController = asyncHandler(
  async (req: Request, res: Response) => {
    const status = Array.isArray(req.query.status)
      ? req.query.status[0]
      : req.query.status;

    const result = await getMyLoans(req.user!.userId, {
      status: typeof status === "string" ? status : undefined,
    });

    return sendResponse({
      res,
      statusCode: 200,
      message: "Loans fetched successfully",
      data: result,
    });
  },
);

export const getMyLoanByIdController = asyncHandler(
  async (req: Request, res: Response) => {
    const loanId = Array.isArray(req.params.loanId)
      ? req.params.loanId[0]
      : req.params.loanId;

    const result = await getMyLoanById(req.user!.userId, loanId);

    return sendResponse({
      res,
      statusCode: 200,
      message: "Loan fetched successfully",
      data: result,
    });
  },
);

export const getMyLoanByLoanNumberController = asyncHandler(
  async (req: Request, res: Response) => {
    const loanNumber = Array.isArray(req.params.loanNumber)
      ? req.params.loanNumber[0]
      : req.params.loanNumber;

    const result = await getMyLoanByLoanNumber(req.user!.userId, loanNumber);

    return sendResponse({
      res,
      statusCode: 200,
      message: "Loan fetched successfully",
      data: result,
    });
  },
);
