import { ERROR_CODES, ERROR_STATUS } from "../constants/errors.constants";
import { AppError } from "./AppError";

export class TooManyRequestsError extends AppError {
  constructor(
    message = "Too many requests. Please try again later.",
    details?: unknown,
    cause?: unknown,
  ) {
    super({
      message,
      statusCode: ERROR_STATUS.TOO_MANY_REQUESTS,
      code: ERROR_CODES.TOO_MANY_REQUESTS,
      details,
      cause,
    });
  }
}