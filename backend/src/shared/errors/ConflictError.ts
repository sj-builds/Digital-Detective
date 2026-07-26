import { ERROR_CODES, ERROR_STATUS } from "../constants/errors.constants";
import { AppError } from "./AppError";

export class ConflictError extends AppError {
  constructor(
    message = "The requested operation conflicts with the current resource state.",
    details?: unknown,
    cause?: unknown,
  ) {
    super({
      message,
      statusCode: ERROR_STATUS.CONFLICT,
      code: ERROR_CODES.CONFLICT,
      details,
      cause,
    });
  }
}