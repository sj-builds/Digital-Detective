import type { Request, Response } from "express";

import { env } from "../../config/env";
import { AUTH_CONSTANTS } from "../../shared/constants/auth.constants";

import * as authService from "./auth.service";
import type { LoginRequest, RegisterRequest } from "./auth.validator";

function setRefreshCookie(res: Response, refreshToken: string): void {
  res.cookie(env.REFRESH_COOKIE_NAME, refreshToken, {
    httpOnly: true,
    secure: env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/api/v1/auth",
    maxAge: AUTH_CONSTANTS.REFRESH_TOKEN_TTL_DAYS * 24 * 60 * 60 * 1000,
  });
}

function clearRefreshCookie(res: Response): void {
  res.clearCookie(env.REFRESH_COOKIE_NAME, {
    httpOnly: true,
    secure: env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/api/v1/auth",
  });
}

function getRefreshToken(req: Request): string | undefined {
  const cookieHeader = req.headers.cookie;

  if (!cookieHeader) {
    return undefined;
  }

  const cookie = cookieHeader
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${env.REFRESH_COOKIE_NAME}=`));

  if (!cookie) {
    return undefined;
  }

  return decodeURIComponent(
    cookie.slice(env.REFRESH_COOKIE_NAME.length + 1),
  );
}

export async function registerController(
  req: Request,
  res: Response,
): Promise<void> {
  const result = await authService.register(
    req.body as RegisterRequest,
    req.get("user-agent"),
    req.ip,
  );

  setRefreshCookie(res, result.tokens.refreshToken);

  res.status(201).json({
    success: true,
    data: {
      user: result.user,
      accessToken: result.tokens.accessToken,
      expiresIn: result.tokens.expiresIn,
    },
  });
}

export async function loginController(
  req: Request,
  res: Response,
): Promise<void> {
  const result = await authService.login(
    req.body as LoginRequest,
    req.get("user-agent"),
    req.ip,
  );

  setRefreshCookie(res, result.tokens.refreshToken);

  res.status(200).json({
    success: true,
    data: {
      user: result.user,
      accessToken: result.tokens.accessToken,
      expiresIn: result.tokens.expiresIn,
    },
  });
}

export async function refreshController(
  req: Request,
  res: Response,
): Promise<void> {
  const refreshToken = getRefreshToken(req);

  if (!refreshToken) {
    res.status(401).json({
      success: false,
      message: "Refresh token is missing",
    });
    return;
  }

  const tokens = await authService.refresh(refreshToken);

  setRefreshCookie(res, tokens.refreshToken);

  res.status(200).json({
    success: true,
    data: {
      accessToken: tokens.accessToken,
      expiresIn: tokens.expiresIn,
    },
  });
}

export async function logoutController(
  req: Request,
  res: Response,
): Promise<void> {
  const refreshToken = getRefreshToken(req);

  if (refreshToken) {
    await authService.logout(refreshToken);
  }

  clearRefreshCookie(res);

  res.status(200).json({
    success: true,
    message: "Logged out successfully",
  });
}
