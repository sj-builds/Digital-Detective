import { BadRequestError } from "../../errors/BadRequestError";

export const mapMulterError = (
    error: unknown,
): BadRequestError | null => {
  return null;
};