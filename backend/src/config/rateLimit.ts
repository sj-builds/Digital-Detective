type RateLimitStrategy =
  | "ip"
  | "user"
  | "ip+email"
  | "ip+session";

interface RateLimitRule {
  windowMs: number;
  max: number;
  keyBy: RateLimitStrategy;
}

const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;

export const rateLimitConfig = Object.freeze({
  login: {
    windowMs: 15 * MINUTE,
    max: 5,
    keyBy: "ip+email",
  },

  register: {
    windowMs: HOUR,
    max: 10,
    keyBy: "ip",
  },

  refresh: {
    windowMs: HOUR,
    max: 30,
    keyBy: "ip+session",
  },

  actionWrite: {
    windowMs: MINUTE,
    max: 60,
    keyBy: "user",
  },

  authenticatedWrite: {
    windowMs: MINUTE,
    max: 30,
    keyBy: "user",
  },

  authenticatedRead: {
    windowMs: MINUTE,
    max: 120,
    keyBy: "user",
  },

  publicRead: {
    windowMs: MINUTE,
    max: 60,
    keyBy: "ip",
  },
} as const satisfies Record<string, RateLimitRule>);

export type RateLimitKey = keyof typeof rateLimitConfig;