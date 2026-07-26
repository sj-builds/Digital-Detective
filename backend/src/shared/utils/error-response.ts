import { AppError } from "../errors/AppError";

export interface ErrorResponse {
  success: false;
  error: {
    code: string;
    message: string;
    requestId: string;
    details?: unknown;
  };
}

export const createErrorResponse = (
  error: AppError,
  requestId: string,
): ErrorResponse => ({
  success: false,
  error: {
    code: error.code,
    message: error.message,
    requestId,
    error: {
    code: error.code,
    message: error.message,
    requestId,
    ...(error.details
        ? { details: error.details }
        : {}),
},
  },
});