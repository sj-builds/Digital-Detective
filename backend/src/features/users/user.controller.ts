import type { Request, Response } from "express";

import {
  AuthError,
} from "../../shared/errors/AppError";

import * as userService from "./user.service";
import type { UpdateProfileRequest } from "./user.validator";

export async function getProfileController(
  req: Request,
  res: Response,
): Promise<void> {
  if (!req.user) {
    throw new AuthError("Authentication required");
  }

  const user = await userService.getProfile(req.user.id);

  res.status(200).json({
    success: true,
    data: { user },
  });
}

export async function updateProfileController(
  req: Request,
  res: Response,
): Promise<void> {
  if (!req.user) {
    throw new AuthError("Authentication required");
  }

  const user = await userService.updateProfile(
    req.user.id,
    req.body as UpdateProfileRequest,
  );

  res.status(200).json({
    success: true,
    data: { user },
  });
}
