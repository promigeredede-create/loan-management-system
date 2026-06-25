import { Router } from "express";
import { authenticate } from "../../middleware/auth.middleware";
import { authorize } from "../../middleware/role.middleware";
import { validateRequest } from "../../middleware/validate.middleware";
import { ROLES } from "../../common/constants/roles";
import {
  getMyLoanByIdController,
  getMyLoanByLoanNumberController,
  getMyLoansController,
} from "./loan.controller";
import {
  getMyLoansQuerySchema,
  loanIdParamSchema,
  loanNumberParamSchema,
} from "./loan.validation";

const router = Router();

router.use(authenticate, authorize(ROLES.BORROWER));

router.get("/me", validateRequest(getMyLoansQuerySchema), getMyLoansController);

router.get(
  "/me/id/:loanId",
  validateRequest(loanIdParamSchema),
  getMyLoanByIdController,
);

router.get(
  "/me/number/:loanNumber",
  validateRequest(loanNumberParamSchema),
  getMyLoanByLoanNumberController,
);

export default router;
