import { ZodError } from "zod";

import { ValidationError } from "../../errors/ValidationError";
import type { ValidationDetails } from "../../types/validation.types";

export const mapValidationError = (
  error: unknown,
): ValidationError | null => {
  if (!(error instanceof ZodError)) {
    return null;
  }

  const details: ValidationDetails = error.issues.map((issue) => ({
    field: issue.path.join(".") || "root",
    messages: [issue.message],
  }));

  return new ValidationError(details);
};