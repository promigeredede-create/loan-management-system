import { Request, Response } from "express";
import { asyncHandler } from "../../../common/errors/async-handler";
import { sendResponse } from "../../../common/utils/response";
import { getInProgressApplications, getSalesLeads } from "./sales.service";

export const getSalesLeadsController = asyncHandler(
  async (_req: Request, res: Response) => {
    const result = await getSalesLeads();

    return sendResponse({
      res,
      statusCode: 200,
      message: "Sales leads fetched successfully",
      data: result,
    });
  },
);

export const getInProgressApplicationsController = asyncHandler(
  async (_req: Request, res: Response) => {
    const result = await getInProgressApplications();

    return sendResponse({
      res,
      statusCode: 200,
      message: "In-progress applications fetched successfully",
      data: result,
    });
  },
);
