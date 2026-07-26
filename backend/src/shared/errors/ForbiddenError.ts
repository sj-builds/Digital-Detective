import { ERROR_CODES, ERROR_STATUS } from "../constants/errors.constants";
import { AppError } from "./AppError";

export class ForbiddenError extends AppError {
  constructor(
    message = "You do not have permission to perform this action.",
    details?: unknown,
    cause?: unknown,
  ) {
    super({
      message,
      statusCode: ERROR_STATUS.FORBIDDEN,
      code: ERROR_CODES.FORBIDDEN,
      details,
      cause,
    });
  }
}