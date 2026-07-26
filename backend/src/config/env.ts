import "dotenv/config";

import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),

  APP_NAME: z.string().min(1).default("digital-detective-api"),

  PORT: z.coerce.number().int().min(1).max(65535).default(4000),

  LOG_LEVEL: z
    .enum(["fatal", "error", "warn", "info", "debug", "trace"])
    .default("info"),

  DATABASE_URL: z
    .string()
    .url("DATABASE_URL must be a valid URL"),

  JWT_PRIVATE_KEY: z
    .string()
    .min(1, "JWT_PRIVATE_KEY is required"),

  JWT_PUBLIC_KEY: z
    .string()
    .min(1, "JWT_PUBLIC_KEY is required"),

  JWT_ACCESS_TOKEN_TTL_MIN: z
    .coerce
    .number()
    .int()
    .positive()
    .default(15),

  JWT_REFRESH_TOKEN_TTL_DAYS: z
    .coerce
    .number()
    .int()
    .positive()
    .default(7),

  CORS_ALLOWED_ORIGINS: z
    .string()
    .min(1, "CORS_ALLOWED_ORIGINS is required"),

  REFRESH_COOKIE_NAME: z
    .string()
    .min(1)
    .default("refreshToken"),

  COOKIE_SECURE: z.coerce.boolean().default(false),

  COOKIE_SAME_SITE: z
    .enum(["strict", "lax", "none"])
    .default("lax"),

  BCRYPT_ROUNDS: z
    .coerce
    .number()
    .int()
    .min(10)
    .max(15)
    .default(12),

  RATE_LIMIT_WINDOW_MS: z
    .coerce
    .number()
    .int()
    .positive()
    .default(60_000),

  RATE_LIMIT_MAX_REQUESTS: z
    .coerce
    .number()
    .int()
    .positive()
    .default(100),

  REQUEST_ID_HEADER: z
    .string()
    .min(1)
    .default("x-request-id"),

  MAX_JSON_BODY_SIZE: z
    .string()
    .regex(
      /^\d+\s*(kb|mb)$/i,
      "MAX_JSON_BODY_SIZE must be like '100kb' or '1mb'"
    )
    .default("1mb"),

  TRUST_PROXY: z.coerce.boolean().default(false),
});

function loadEnv() {
  const parsed = envSchema.safeParse(process.env);

  if (!parsed.success) {
    console.error("\n❌ Invalid environment configuration\n");
    console.error(parsed.error.format());
    process.exit(1);
  }

  return Object.freeze(parsed.data);
}

export const env = loadEnv();

export const allowedOrigins = [
  ...new Set(
    env.CORS_ALLOWED_ORIGINS
      .split(",")
      .map(origin => origin.trim())
      .filter(Boolean),
  ),
];

export type Env = Readonly<typeof env>;