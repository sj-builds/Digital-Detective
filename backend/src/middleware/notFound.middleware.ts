import { randomUUID } from "node:crypto";
import type { NextFunction, Request, Response } from "express";

import { env } from "../config/env";

export function requestIdMiddleware(
  req: Request,
  res: Response,
  next: NextFunction,
): void {
  const headerName = env.REQUEST_ID_HEADER;

  const incomingRequestId = req.header(headerName);

  const requestId =
    incomingRequestId && incomingRequestId.trim().length > 0
      ? incomingRequestId
      : randomUUID();

  req.requestId = requestId;

  res.setHeader(headerName, requestId);

  next();
}