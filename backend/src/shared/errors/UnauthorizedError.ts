import { ERROR_CODES, ERROR_STATUS } from "../constants/errors.constants";
import { AppError } from "./AppError";

export class UnauthorizedError extends AppError {
  constructor(
    message = "Authentication required.",
    details?: unknown,
    cause?: unknown,
  ) {
    super({
      message,
      statusCode: ERROR_STATUS.UNAUTHORIZED,
      code: ERROR_CODES.UNAUTHORIZED,
      details,
      cause,
    });
  }
}