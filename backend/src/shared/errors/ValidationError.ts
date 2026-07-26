import { ERROR_CODES, ERROR_STATUS } from "../constants/errors.constants";
import type { ValidationDetails } from "../types/validation.types";
import { AppError } from "./AppError";

export class ValidationError extends AppError {
  constructor(
    details: ValidationDetails,
    message = "Validation failed.",
    cause?: unknown,
  ) {
    super({
      message,
      statusCode: ERROR_STATUS.VALIDATION_ERROR,
      code: ERROR_CODES.VALIDATION_ERROR,
      details,
      cause,
      isOperational: true,
    });
  }
}