import { logger } from "../config/logger";

export const errorLogger = logger.child({
  module: "error",
});