import type { RequestHandler } from "express";

import { prisma } from "../database";
import {
  AuthError,
  NotFoundError,
} from "../shared/errors/AppError";
import { asyncHandler } from "../shared/utils/asyncHandler";

export function requireAttemptOwnership(
  paramName = "id",
): RequestHandler {
  return asyncHandler(async (req, _res, next) => {
    if (!req.user) {
      throw new AuthError("Authentication required");
    }

    const attemptId = req.params[paramName];

    if (!attemptId) {
      throw new NotFoundError("Investigation attempt not found");
    }

    const attempt = await prisma.missionAttempt.findFirst({
      where: {
        id: attemptId,
        userId: req.user.id,
      },
      select: {
        id: true,
      },
    });

    if (!attempt) {
      throw new NotFoundError("Investigation attempt not found");
    }

    next();
  });
}
