import { logger } from "../config/logger";

export const auditLogger = logger.child({
  module: "audit",
});