import { Request, Response } from "express";
import { asyncHandler } from "../../common/errors/async-handler";
import { sendResponse } from "../../common/utils/response";
import {
  getMyApplicationById,
  getMyLatestApplication,
  savePersonalDetails,
  submitApplication,
  uploadSalarySlip,
} from "./application.service";

export const savePersonalDetailsController = asyncHandler(
  async (req: Request, res: Response) => {
    const result = await savePersonalDetails(req.user!.userId, req.body);

    return sendResponse({
      res,
      statusCode: 200,
      message: result.brePassed
        ? "Personal details saved and BRE passed"
        : "Personal details saved but BRE failed",
      data: result,
    });
  },
);

export const uploadSalarySlipController = asyncHandler(
  async (req: Request, res: Response) => {
    const result = await uploadSalarySlip(
      req.user!.userId,
      req.file as Express.Multer.File,
    );

    return sendResponse({
      res,
      statusCode: 200,
      message: "Salary slip uploaded successfully",
      data: result,
    });
  },
);

export const submitApplicationController = asyncHandler(
  async (req: Request, res: Response) => {
    const result = await submitApplication(req.user!.userId, req.body);

    return sendResponse({
      res,
      statusCode: 201,
      message: "Loan application submitted successfully",
      data: result,
    });
  },
);

export const getMyLatestApplicationController = asyncHandler(
  async (req: Request, res: Response) => {
    const result = await getMyLatestApplication(req.user!.userId);

    return sendResponse({
      res,
      statusCode: 200,
      message: "Latest application fetched successfully",
      data: result,
    });
  },
);

export const getMyApplicationByIdController = asyncHandler(
  async (req: Request, res: Response) => {
    const applicationId = Array.isArray(req.params.applicationId)
      ? req.params.applicationId[0]
      : req.params.applicationId;

    const result = await getMyApplicationById(req.user!.userId, applicationId);

    return sendResponse({
      res,
      statusCode: 200,
      message: "Application fetched successfully",
      data: result,
    });
  },
);
