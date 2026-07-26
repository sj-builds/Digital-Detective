import { logger } from "../config/logger";

export const requestLogger = logger.child({
  module: "request",
});