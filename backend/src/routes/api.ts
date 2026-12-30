import { Router } from "express";

import healthRouter from "../features/health/health.routes";
import authRouter from "../features/auth/auth.routes";

const router = Router();

router.use("/health", healthRouter);
router.use("/v1/auth", authRouter);

export default router;
