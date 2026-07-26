import type { RequestHandler } from "express";
import rateLimit from "express-rate-limit";

import { rateLimitConfig, type RateLimitKey } from "../config/rateLimit";

function getKeyGenerator(strategy: (typeof rateLimitConfig)[RateLimitKey]["keyBy"]) {
  switch (strategy) {
    case "ip":
      return (req: any) => req.ip;

    case "user":
      return (req: any) => req.user?.id ?? req.ip;

    case "ip+email":
      return (req: any) => {
        const email =
          typeof req.body?.email === "string"
            ? req.body.email.toLowerCase()
            : "anonymous";

        return `${req.ip}:${email}`;
      };

    case "ip+session":
      return (req: any) => {
        const sessionId =
          typeof req.body?.sessionId === "string"
            ? req.body.sessionId
            : "anonymous";

        return `${req.ip}:${sessionId}`;
      };
  }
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

    keyGenerator: getKeyGenerator(config.keyBy),

    message: {
      success: false,
      error: {
        code: "RATE_LIMIT_EXCEEDED",
        message: "Too many requests. Please try again later.",
      },
    },
  });
}