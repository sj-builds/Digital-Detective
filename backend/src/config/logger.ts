import pino from "pino";

import { env } from "./env";

export const logger = pino({
  level: env.LOG_LEVEL,

  base: {
    service: env.APP_NAME,
    environment: env.NODE_ENV,
  },

  timestamp: pino.stdTimeFunctions.isoTime,

  messageKey: "message",

  errorKey: "error",

  formatters: {
    level(label) {
      return {
        level: label.toUpperCase(),
      };
    },
  },

  redact: {
    paths: [
      "req.headers.authorization",
      "req.headers.cookie",

      "req.body.password",
      "req.body.confirmPassword",
      "req.body.token",
      "req.body.accessToken",
      "req.body.refreshToken",

      "body.password",
      "body.confirmPassword",
      "body.token",
      "body.accessToken",
      "body.refreshToken",

      "user.password",

      "*.password",
      "*.confirmPassword",
      "*.token",
      "*.accessToken",
      "*.refreshToken",
      "*.secret",
      "*.apiKey",
    ],
    censor: "[REDACTED]",
  },

  serializers: {
    err: pino.stdSerializers.err,
  },

  transport:
    env.NODE_ENV === "development"
      ? {
          target: "pino-pretty",
          options: {
            colorize: true,
            translateTime: "SYS:standard",
            ignore: "pid,hostname",
            singleLine: true,
          },
        }
      : undefined,
});