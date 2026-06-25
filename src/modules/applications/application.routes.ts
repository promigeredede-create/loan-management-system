import { Router } from "express";
import {
  getMyApplicationByIdController,
  getMyLatestApplicationController,
  savePersonalDetailsController,
  submitApplicationController,
  uploadSalarySlipController,
} from "./application.controller";
import { authenticate } from "../../middleware/auth.middleware";
import { authorize } from "../../middleware/role.middleware";
import { validateRequest } from "../../middleware/validate.middleware";
import {
  applicationIdParamSchema,
  savePersonalDetailsSchema,
  submitApplicationSchema,
} from "./application.validation";
import { ROLES } from "../../common/constants/roles";
import { uploadSalarySlip } from "../../middleware/upload.middleware";

const router = Router();

router.use(authenticate, authorize(ROLES.BORROWER));

router.post(
  "/personal-details",
  validateRequest(savePersonalDetailsSchema),
  savePersonalDetailsController,
);

router.post(
  "/upload-salary-slip",
  uploadSalarySlip.single("salarySlip"),
  uploadSalarySlipController,
);

router.post(
  "/submit",
  validateRequest(submitApplicationSchema),
  submitApplicationController,
);

router.get("/me/latest", getMyLatestApplicationController);

router.get(
  "/me/:applicationId",
  validateRequest(applicationIdParamSchema),
  getMyApplicationByIdController,
);

export default router;
