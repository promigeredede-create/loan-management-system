import { Request, Response } from "express";
import { asyncHandler } from "../../common/errors/async-handler";
import { sendResponse } from "../../common/utils/response";
import {
  createPayment,
  getPaymentById,
  getPaymentsByLoanId,
} from "./payment.service";

export const createPaymentController = asyncHandler(
  async (req: Request, res: Response) => {
    const result = await createPayment(req.user!.userId, req.body);

    return sendResponse({
      res,
      statusCode: 201,
      message: "Payment recorded successfully",
      data: result,
    });
  },
);

export const getPaymentsByLoanIdController = asyncHandler(
  async (req: Request, res: Response) => {
    const loanId = Array.isArray(req.params.loanId)
      ? req.params.loanId[0]
      : req.params.loanId;

    const result = await getPaymentsByLoanId(loanId);

    return sendResponse({
      res,
      statusCode: 200,
      message: "Payments fetched successfully",
      data: result,
    });
  },
);

export const getPaymentByIdController = asyncHandler(
  async (req: Request, res: Response) => {
    const paymentId = Array.isArray(req.params.paymentId)
      ? req.params.paymentId[0]
      : req.params.paymentId;

    const result = await getPaymentById(paymentId);

    return sendResponse({
      res,
      statusCode: 200,
      message: "Payment fetched successfully",
      data: result,
    });
  },
);
