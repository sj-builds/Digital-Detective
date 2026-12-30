import { Router, type RequestHandler } from "express";
import { z } from "zod";

import {
  loginLimiter,
  registerLimiter,
  refreshLimiter,
} from "../../middleware/rateLimit.middleware";
import { asyncHandler } from "../../shared/utils/asyncHandler";

import {
  loginController,
  logoutController,
  refreshController,
  registerController,
} from "./auth.controller";

import {
  loginSchema,
  registerSchema,
} from "./auth.validator";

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

router.post(
  "/register",
  registerLimiter,
  validateBody(registerSchema),
  asyncHandler(registerController),
);

router.post(
  "/login",
  loginLimiter,
  validateBody(loginSchema),
  asyncHandler(loginController),
);

router.post(
  "/refresh",
  refreshLimiter,
  asyncHandler(refreshController),
);

router.post("/logout", asyncHandler(logoutController));

export default router;
