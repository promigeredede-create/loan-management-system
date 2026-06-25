import { Request, Response } from "express";
import { asyncHandler } from "../../../common/errors/async-handler";
import { sendResponse } from "../../../common/utils/response";
import {
  addPaymentForCollection,
  getDisbursedLoansForCollection,
  getLoanPaymentsForCollection,
} from "./collection.service";

export const getDisbursedLoansForCollectionController = asyncHandler(
  async (_req: Request, res: Response) => {
    const result = await getDisbursedLoansForCollection();

    return sendResponse({
      res,
      statusCode: 200,
      message: "Disbursed loans fetched successfully",
      data: result,
    });
  },
);

export const getLoanPaymentsForCollectionController = asyncHandler(
  async (req: Request, res: Response) => {
    const loanId = Array.isArray(req.params.loanId)
      ? req.params.loanId[0]
      : req.params.loanId;

    const result = await getLoanPaymentsForCollection(loanId);

    return sendResponse({
      res,
      statusCode: 200,
      message: "Loan payments fetched successfully",
      data: result,
    });
  },
);

export const addPaymentForCollectionController = asyncHandler(
  async (req: Request, res: Response) => {
    const result = await addPaymentForCollection(req.user!.userId, req.body);

    return sendResponse({
      res,
      statusCode: 201,
      message: "Payment recorded successfully",
      data: result,
    });
  },
);
