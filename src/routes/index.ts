import { Router } from "express";
import authRoutes from "../modules/auth/auth.routes";
import applicationRoutes from "../modules/applications/application.routes";
import loanRoutes from "../modules/loans/loan.routes";
import paymentRoutes from "../modules/payments/payment.routes";
import dashboardRoutes from "../modules/dashboard/dashboard.routes";
import userRoutes from "../modules/users/user.routes";

const router = Router();

router.use("/auth", authRoutes);
router.use("/users", userRoutes);
router.use("/applications", applicationRoutes);
router.use("/loans", loanRoutes);
router.use("/payments", paymentRoutes);
router.use("/dashboard", dashboardRoutes);

export default router;
