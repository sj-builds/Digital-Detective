import { AppError } from "../../errors/AppError";

import { mapJwtError } from "./jwt-error.mapper";
import { mapPrismaError } from "./prisma-error.mapper";
import { mapRedisError } from "./redis-error.mapper";
import { mapUnknownError } from "./unknown-error.mapper";
import { mapValidationError } from "./validation-error.mapper";
import { mapMulterError } from "./multer-error.mapper";

export const mapError = (error: unknown): AppError => {
  return (
    mapValidationError(error) ??
    mapJwtError(error) ??
    mapPrismaError(error) ??
    mapMulterError(error) ??
    mapRedisError(error) ??
    mapUnknownError(error)
  );
};