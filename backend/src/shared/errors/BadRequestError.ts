import { ERROR_CODES, ERROR_STATUS } from "../constants/errors.constants";
import { AppError } from "./AppError";

export class BadRequestError extends AppError {
  constructor(
    message = "Bad request.",
    details?: unknown,
    cause?: unknown,
  ) {
    super({
      message,
      statusCode: ERROR_STATUS.BAD_REQUEST,
      code: ERROR_CODES.BAD_REQUEST,
      details,
      cause,
    });
  }
}