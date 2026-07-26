import { InternalServerError } from "../../errors/InternalServerError";

export const mapRedisError = (
    error: unknown,
): InternalServerError | null => {
  return null;
};