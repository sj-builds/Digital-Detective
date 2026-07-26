import { env } from "./env";

const MINUTE = 60;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

export const jwtConfig = Object.freeze({
  algorithm: "RS256" as const,

  signingKey: env.JWT_PRIVATE_KEY
    .trim()
    .replace(/\\n/g, "\n"),

  verificationKey: env.JWT_PUBLIC_KEY
    .trim()
    .replace(/\\n/g, "\n"),

  accessTokenTtlSeconds:
    env.JWT_ACCESS_TOKEN_TTL_MIN * MINUTE,

  refreshTokenTtlSeconds:
    env.JWT_REFRESH_TOKEN_TTL_DAYS * DAY,

  cookie: {
    name: env.REFRESH_COOKIE_NAME,
    secure: env.COOKIE_SECURE,
    sameSite: env.COOKIE_SAME_SITE,
  },
});