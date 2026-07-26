import type { NextFunction, Request, Response } from "express";

import { errorLogger } from "../logger/error.logger";
import { mapError } from "../shared/utils/error-mappers";
import { createErrorResponse } from "../shared/utils/error-response";

export const errorMiddleware = (
  error: unknown,
  req: Request,
  res: Response,
  _next: NextFunction,
): void => {
  const appError = mapError(error);

  const logData = {
    requestId: req.requestId,
    userId: req.user?.id ?? null,
    method: req.method,
    path: req.originalUrl,
    ip: req.ip,
    userAgent: req.headers["user-agent"],
    statusCode: appError.statusCode,
    errorCode: appError.code,
    stack: error instanceof Error ? error.stack : undefined,
  };

  if (appError.cause) {
    Object.assign(logData, {
      cause: appError.cause,
    });
  }

  errorLogger.error(logData, appError.message);

  res
    .status(appError.statusCode)
    .json(createErrorResponse(appError, req.requestId));
};