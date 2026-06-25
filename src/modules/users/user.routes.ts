import { Router } from "express";
import { authenticate } from "../../middleware/auth.middleware";
import { authorize } from "../../middleware/role.middleware";
import { validateRequest } from "../../middleware/validate.middleware";
import { ROLES } from "../../common/constants/roles";
import {
  createEmployeeUserController,
  getMyProfileController,
  getUserByIdController,
  getUsersController,
  updateUserStatusController,
} from "./user.controller";
import {
  createEmployeeSchema,
  getUsersQuerySchema,
  updateUserStatusSchema,
  userIdParamSchema,
} from "./user.validation";

const router = Router();

router.get("/me", authenticate, getMyProfileController);

router.get(
  "/",
  authenticate,
  authorize(ROLES.ADMIN),
  validateRequest(getUsersQuerySchema),
  getUsersController,
);

router.get(
  "/:userId",
  authenticate,
  authorize(ROLES.ADMIN),
  validateRequest(userIdParamSchema),
  getUserByIdController,
);

router.post(
  "/employee",
  authenticate,
  authorize(ROLES.ADMIN),
  validateRequest(createEmployeeSchema),
  createEmployeeUserController,
);

router.patch(
  "/:userId/status",
  authenticate,
  authorize(ROLES.ADMIN),
  validateRequest(updateUserStatusSchema),
  updateUserStatusController,
);

export default router;
