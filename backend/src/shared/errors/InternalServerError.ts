import { ERROR_CODES, ERROR_STATUS } from "../constants/errors.constants";
import { AppError } from "./AppError";

export class InternalServerError extends AppError {
  constructor(
    message = "Something went wrong. Please try again later.",
    cause?: unknown,
  ) {
    super({
      message,
      statusCode: ERROR_STATUS.INTERNAL_SERVER_ERROR,
      code: ERROR_CODES.INTERNAL_SERVER_ERROR,
      cause,
      isOperational: false,
    });
  }
}