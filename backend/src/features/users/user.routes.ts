import { Router, type RequestHandler } from "express";
import { z } from "zod";

import { authenticate } from "../../middleware/auth.middleware";
import {
  authenticatedReadLimiter,
  authenticatedWriteLimiter,
} from "../../middleware/rateLimit.middleware";
import { asyncHandler } from "../../shared/utils/asyncHandler";

import {
  getProfileController,
  updateProfileController,
} from "./user.controller";
import { updateProfileSchema } from "./user.validator";

const router = Router();

function validateBody(schema: z.ZodTypeAny): RequestHandler {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: result.error.flatten().fieldErrors,
      });
      return;
    }

    req.body = result.data;
    next();
  };
}

router.get(
  "/profile",
  authenticate,
  authenticatedReadLimiter,
  asyncHandler(getProfileController),
);

router.patch(
  "/profile",
  authenticate,
  authenticatedWriteLimiter,
  validateBody(updateProfileSchema),
  asyncHandler(updateProfileController),
);

export default router;
