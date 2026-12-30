import { createHash } from "node:crypto";
import { rateLimit } from "express-rate-limit";
import type { Request } from "express";

import { env } from "../config/env";
import { rateLimitConfig } from "../config/rateLimit";

function getClientIp(req: Request): string {
  return req.ip ?? "127.0.0.1";
}

function getEmail(req: Request): string {
  const email = req.body?.email;

  return typeof email === "string" ? email.trim().toLowerCase() : "unknown";
}

function getRefreshTokenHash(req: Request): string {
  const cookieHeader = req.headers.cookie;

  if (!cookieHeader) {
    return "missing";
  }

  const cookie = cookieHeader
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${env.REFRESH_COOKIE_NAME}=`));

  if (!cookie) {
    return "missing";
  }

  const token = decodeURIComponent(
    cookie.slice(env.REFRESH_COOKIE_NAME.length + 1),
  );

  return createHash("sha256").update(token).digest("hex");
}

function getUserId(req: Request): string {
  return req.user?.id ?? getClientIp(req);
}

function createLimiter(
  config: (typeof rateLimitConfig)[keyof typeof rateLimitConfig],
  keyGenerator?: (req: Request) => string,
) {
  return rateLimit({
    windowMs: config.windowMs,
    limit: config.max,
    standardHeaders: "draft-7",
    legacyHeaders: false,
    keyGenerator,
    handler: (_req, res) => {
      res.status(429).json({
        success: false,
        error: {
          code: "RATE_LIMITED",
          message: "Too many requests. Please try again later.",
        },
      });
    },
  });
}

export const loginLimiter = createLimiter(
  rateLimitConfig.login,
  (req) => `${getClientIp(req)}:${getEmail(req)}`,
);

export const registerLimiter = createLimiter(
  rateLimitConfig.register,
);

export const refreshLimiter = createLimiter(
  rateLimitConfig.refresh,
  (req) => `${getClientIp(req)}:${getRefreshTokenHash(req)}`,
);

export const actionWriteLimiter = createLimiter(
  rateLimitConfig.actionWrite,
  getUserId,
);

export const authenticatedWriteLimiter = createLimiter(
  rateLimitConfig.authenticatedWrite,
  getUserId,
);

export const authenticatedReadLimiter = createLimiter(
  rateLimitConfig.authenticatedRead,
  getUserId,
);

export const publicReadLimiter = createLimiter(
  rateLimitConfig.publicRead,
);
