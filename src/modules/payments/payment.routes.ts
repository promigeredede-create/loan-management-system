import { Router } from "express";
import { authenticate } from "../../middleware/auth.middleware";
import { authorize } from "../../middleware/role.middleware";
import { validateRequest } from "../../middleware/validate.middleware";
import { ROLES } from "../../common/constants/roles";
import {
  createPaymentController,
  getPaymentByIdController,
  getPaymentsByLoanIdController,
} from "./payment.controller";
import {
  createPaymentSchema,
  loanIdParamSchema,
  paymentIdParamSchema,
} from "./payment.validation";

const router = Router();

router.use(authenticate, authorize(ROLES.ADMIN, ROLES.COLLECTION));

router.post("/", validateRequest(createPaymentSchema), createPaymentController);

router.get(
  "/loan/:loanId",
  validateRequest(loanIdParamSchema),
  getPaymentsByLoanIdController,
);

router.get(
  "/:paymentId",
  validateRequest(paymentIdParamSchema),
  getPaymentByIdController,
);

export default router;
