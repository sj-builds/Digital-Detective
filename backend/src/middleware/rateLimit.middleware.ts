import type { Request, RequestHandler } from "express";
import rateLimit from "express-rate-limit";

import { rateLimitConfig, type RateLimitKey } from "../config/rateLimit";
import { env } from "../config/env";

type KeyStrategy = (typeof rateLimitConfig)[RateLimitKey]["keyBy"];

function keyGenerator(strategy: KeyStrategy) {
  return (req: Request): string => {
    switch (strategy) {
      case "ip":
        return req.ip ?? "unknown";

      case "user":
        return req.user?.id ?? req.ip ?? "unknown";

      case "ip+email": {
        const email =
          typeof req.body?.email === "string"
            ? req.body.email.trim().toLowerCase()
            : "anonymous";

        return `${req.ip}:${email}`;
      }

      case "ip+session": {
        const sessionId =
          typeof req.cookies?.[env.REFRESH_COOKIE_NAME] === "string"
            ? req.cookies[env.REFRESH_COOKIE_NAME]
            : "anonymous";

        return `${req.ip}:${sessionId}`;
      }
    }
  };
}

export function createRateLimitMiddleware(
  key: RateLimitKey,
): RequestHandler {
  const config = rateLimitConfig[key];

  return rateLimit({
    windowMs: config.windowMs,
    max: config.max,

    standardHeaders: true,
    legacyHeaders: false,

    keyGenerator: keyGenerator(config.keyBy),

    message: {
      success: false,
      error: {
        code: "RATE_LIMIT_EXCEEDED",
        message: "Too many requests. Please try again later.",
      },
    },
  });
}