import { Router } from "express";

import healthRouter from "../features/health/health.routes";
import authRouter from "../features/auth/auth.routes";
import userRouter from "../features/users/user.routes";
import caseRouter from "../features/cases/case.routes";
import missionRouter from "../features/missions/mission.routes";

const router = Router();

router.use("/health", healthRouter);
router.use("/v1/auth", authRouter);
router.use("/v1/users", userRouter);
router.use("/v1/cases", caseRouter);
router.use("/v1/missions", missionRouter);

export default router;
