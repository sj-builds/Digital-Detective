import type { RequestHandler } from "express";

import { prisma } from "../database";
import { verifyAccessToken } from "../security";
import { AuthError } from "../shared/errors/AppError";
import { asyncHandler } from "../shared/utils/asyncHandler";

export const authenticate: RequestHandler = asyncHandler(
  async (req, _res, next) => {
    const authorization = req.headers.authorization;

    if (!authorization || !authorization.startsWith("Bearer ")) {
      throw new AuthError("Authentication required");
    }

    const token = authorization.slice(7).trim();

    if (!token) {
      throw new AuthError("Authentication required");
    }

    let payload;

    try {
      payload = verifyAccessToken(token);
    } catch {
      throw new AuthError("Invalid or expired access token");
    }

    const session = await prisma.session.findUnique({
      where: {
        id: payload.sessionId,
      },
      include: {
        user: {
          select: {
            id: true,
            role: true,
            isActive: true,
          },
        },
      },
    });

    if (
      !session ||
      session.userId !== payload.sub ||
      session.revokedAt ||
      session.expiresAt <= new Date() ||
      !session.user.isActive ||
      session.user.role !== payload.role
    ) {
      throw new AuthError("Invalid or expired session");
    }

    req.user = {
      id: session.user.id,
      role: session.user.role,
      sessionId: session.id,
    };

    next();
  },
);
