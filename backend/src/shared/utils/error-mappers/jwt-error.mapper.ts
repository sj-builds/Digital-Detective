import {
  JsonWebTokenError,
  TokenExpiredError,
} from "jsonwebtoken";

import { UnauthorizedError } from "../../errors/UnauthorizedError";

export const mapJwtError = (
  error: unknown,
): UnauthorizedError | null => {
  if (
    error instanceof JsonWebTokenError ||
    error instanceof TokenExpiredError
  ) {
    return new UnauthorizedError(
      "Authentication required.",
      undefined,
      error,
    );
  }

  return null;
};