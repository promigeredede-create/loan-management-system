import { Router } from "express";
import authRoutes from "../modules/auth/auth.routes";
import applicationRoutes from "../modules/applications/application.routes";
import loanRoutes from "../modules/loans/loan.routes";

const router = Router();

router.use("/auth", authRoutes);
router.use("/applications", applicationRoutes);
router.use("/loans", loanRoutes);

export default router;
