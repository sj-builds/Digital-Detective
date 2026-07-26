import { PrismaClient } from "@prisma/client";

import { logger } from "./logger";
import { env } from "./env";

export const prisma = new PrismaClient({
  log:
    env.NODE_ENV === "development"
      ? [
          { emit: "event", level: "warn" },
          { emit: "event", level: "error" },
        ]
      : [{ emit: "event", level: "error" }],
});

prisma.$on("warn", event => {
  logger.warn(
    {
      target: event.target,
      message: event.message,
    },
    "Prisma warning"
  );
});

prisma.$on("error", event => {
  logger.error(
    {
      target: event.target,
      message: event.message,
    },
    "Prisma error"
  );
});

export async function connectDatabase(): Promise<void> {
  try {
    await prisma.$connect();
    logger.info("Database connection established");
  } catch (error) {
    logger.fatal(
      { err: error },
      "Failed to connect to database"
    );
    throw error;
  }
}

export async function disconnectDatabase(): Promise<void> {
  try {
    await prisma.$disconnect();
    logger.info("Database connection closed");
  } catch (error) {
    logger.error(
      { err: error },
      "Failed to disconnect database"
    );
    throw error;
  }
}