import type { RequestHandler } from "express";
import type { Role } from "@prisma/client";

import {
  AuthError,
  ForbiddenError,
} from "../shared/errors/AppError";

export function requireRole(...allowedRoles: Role[]): RequestHandler {
  return (req, _res, next) => {
    if (!req.user) {
      next(new AuthError("Authentication required"));
      return;
    }

    if (!allowedRoles.includes(req.user.role as Role)) {
      next(
        new ForbiddenError(
          "You do not have permission to access this resource",
        ),
      );
      return;
    }

    next();
  };
}
