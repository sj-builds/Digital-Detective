export const AUTH_CONSTANTS = {
  ACCESS_TOKEN_TTL_MINUTES: 15,
  REFRESH_TOKEN_TTL_DAYS: 7,
  PASSWORD_MIN_LENGTH: 8,
  PASSWORD_MAX_LENGTH: 128,
  DISPLAY_NAME_MIN_LENGTH: 2,
  DISPLAY_NAME_MAX_LENGTH: 50,
} as const;

export const AUTH_ERRORS = {
  INVALID_CREDENTIALS: "Invalid email or password",
  EMAIL_ALREADY_EXISTS: "An account with this email already exists",
  ACCOUNT_DISABLED: "This account has been disabled",
  INVALID_REFRESH_TOKEN: "Invalid or expired refresh token",
  UNAUTHORIZED: "Authentication required",
} as const;
