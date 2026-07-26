import { ERROR_CODES, ERROR_STATUS } from "../constants/errors.constants";
import { AppError } from "./AppError";

export class NotFoundError extends AppError {
  constructor(
    message = "The requested resource was not found.",
    details?: unknown,
    cause?: unknown,
  ) {
    super({
      message,
      statusCode: ERROR_STATUS.NOT_FOUND,
      code: ERROR_CODES.NOT_FOUND,
      details,
      cause,
    });
  }
}