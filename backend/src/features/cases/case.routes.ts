import { Router, type RequestHandler } from "express";

import { publicReadLimiter } from "../../middleware/rateLimit.middleware";
import { asyncHandler } from "../../shared/utils/asyncHandler";

import {
  getCasesController,
  getCaseByIdController,
} from "./case.controller";

import {
  listCasesSchema,
  caseIdSchema,
} from "./case.validator";

const router = Router();

const validateListCases: RequestHandler = (req, res, next) => {
  const result = listCasesSchema.safeParse(req.query);

  if (!result.success) {
    res.status(400).json({
      success: false,
      message: "Invalid query parameters",
      errors: result.error.flatten().fieldErrors,
    });
    return;
  }

  next();
};

const validateCaseId: RequestHandler = (req, res, next) => {
  const result = caseIdSchema.safeParse(req.params);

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

router.get(
  "/",
  publicReadLimiter,
  validateListCases,
  asyncHandler(getCasesController),
);

router.get(
  "/:id",
  publicReadLimiter,
  validateCaseId,
  asyncHandler(getCaseByIdController),
);

export default router;
