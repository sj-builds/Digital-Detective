import { Router, type RequestHandler } from "express";

import { publicReadLimiter } from "../../middleware/rateLimit.middleware";
import { asyncHandler } from "../../shared/utils/asyncHandler";

import {
  getMissionsByCaseIdController,
  getMissionByIdController,
} from "./mission.controller";

import {
  caseMissionsParamsSchema,
  missionIdParamsSchema,
} from "./mission.validator";

const router = Router();

const validateCaseMissionsParams: RequestHandler = (req, res, next) => {
  const result = caseMissionsParamsSchema.safeParse(req.params);

  if (!result.success) {
    res.status(400).json({
      success: false,
      message: "Invalid case ID",
      errors: result.error.flatten().fieldErrors,
    });
    return;
  }

  next();
};

const validateMissionId: RequestHandler = (req, res, next) => {
  const result = missionIdParamsSchema.safeParse(req.params);

  if (!result.success) {
    res.status(400).json({
      success: false,
      message: "Invalid mission ID",
      errors: result.error.flatten().fieldErrors,
    });
    return;
  }

  next();
};

router.get(
  "/case/:caseId",
  publicReadLimiter,
  validateCaseMissionsParams,
  asyncHandler(getMissionsByCaseIdController),
);

router.get(
  "/:id",
  publicReadLimiter,
  validateMissionId,
  asyncHandler(getMissionByIdController),
);

export default router;
