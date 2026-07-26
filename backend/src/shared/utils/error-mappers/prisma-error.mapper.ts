import { Prisma } from "@prisma/client";

import { ConflictError } from "../../errors/ConflictError";

export const mapPrismaError = (
  error: unknown,
): ConflictError | null => {
  if (
    error instanceof Prisma.PrismaClientKnownRequestError &&
    error.code === "P2002"
  ) {
    return new ConflictError(
      "The requested resource already exists.",
      undefined,
      error,
    );
  }

  return null;
}