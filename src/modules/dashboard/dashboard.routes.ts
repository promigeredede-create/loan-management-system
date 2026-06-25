import { Router } from "express";
import { authenticate } from "../../middleware/auth.middleware";
import { authorize } from "../../middleware/role.middleware";
import { validateRequest } from "../../middleware/validate.middleware";
import { ROLES } from "../../common/constants/roles";

import {
  getSalesLeadsController,
  getInProgressApplicationsController,
} from "./sales/sales.controller";

import {
  approveLoanController,
  getAppliedLoansController,
  rejectLoanController,
} from "./sanction/sanction.controller";

import {
  getSanctionedLoansController,
  markLoanDisbursedController,
} from "./disbursement/disbursement.controller";

import {
  addPaymentForCollectionController,
  getDisbursedLoansForCollectionController,
  getLoanPaymentsForCollectionController,
} from "./collection/collection.controller";

import { loanIdParamSchema, rejectLoanSchema } from "./dashboard.validation";

import {
  createPaymentSchema,
  loanIdParamSchema as paymentLoanIdParamSchema,
} from "../payments/payment.validation";

const router = Router();

/* =========================
   SALES
========================= */
router.get(
  "/sales/leads",
  authenticate,
  authorize(ROLES.ADMIN, ROLES.SALES),
  getSalesLeadsController,
);

router.get(
  "/sales/in-progress-applications",
  authenticate,
  authorize(ROLES.ADMIN, ROLES.SALES),
  getInProgressApplicationsController,
);

/* =========================
   SANCTION
========================= */
router.get(
  "/sanction/applied-loans",
  authenticate,
  authorize(ROLES.ADMIN, ROLES.SANCTION),
  getAppliedLoansController,
);

router.patch(
  "/sanction/:loanId/approve",
  authenticate,
  authorize(ROLES.ADMIN, ROLES.SANCTION),
  validateRequest(loanIdParamSchema),
  approveLoanController,
);

router.patch(
  "/sanction/:loanId/reject",
  authenticate,
  authorize(ROLES.ADMIN, ROLES.SANCTION),
  validateRequest(rejectLoanSchema),
  rejectLoanController,
);

/* =========================
   DISBURSEMENT
========================= */
router.get(
  "/disbursement/sanctioned-loans",
  authenticate,
  authorize(ROLES.ADMIN, ROLES.DISBURSEMENT),
  getSanctionedLoansController,
);

router.patch(
  "/disbursement/:loanId/disburse",
  authenticate,
  authorize(ROLES.ADMIN, ROLES.DISBURSEMENT),
  validateRequest(loanIdParamSchema),
  markLoanDisbursedController,
);

/* =========================
   COLLECTION
========================= */
router.get(
  "/collection/disbursed-loans",
  authenticate,
  authorize(ROLES.ADMIN, ROLES.COLLECTION),
  getDisbursedLoansForCollectionController,
);

router.get(
  "/collection/:loanId/payments",
  authenticate,
  authorize(ROLES.ADMIN, ROLES.COLLECTION),
  validateRequest(paymentLoanIdParamSchema),
  getLoanPaymentsForCollectionController,
);

router.post(
  "/collection/payment",
  authenticate,
  authorize(ROLES.ADMIN, ROLES.COLLECTION),
  validateRequest(createPaymentSchema),
  addPaymentForCollectionController,
);

export default router;
