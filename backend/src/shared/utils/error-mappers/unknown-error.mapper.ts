import { AppError } from "../../errors/AppError";
import { InternalServerError } from "../../errors/InternalServerError";

export const mapUnknownError = (
  error: unknown,
): AppError => {
  return new InternalServerError(undefined, error);
};