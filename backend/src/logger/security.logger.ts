import { logger } from "../config/logger";

export const securityLogger = logger.child({
  module: "security",
});