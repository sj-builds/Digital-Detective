import { NotFoundError } from "../../shared/errors/AppError";

import * as userRepository from "./user.repository";
import type { UpdateProfileRequest } from "./user.validator";

export async function getProfile(userId: string) {
  const user = await userRepository.findUserProfile(userId);

  if (!user) {
    throw new NotFoundError("User profile not found");
  }

  return user;
}

export async function updateProfile(
  userId: string,
  input: UpdateProfileRequest,
) {
  const user = await userRepository.updateUserProfile(
    userId,
    input.displayName,
  );

  return user;
}
