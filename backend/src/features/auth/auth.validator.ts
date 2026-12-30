import { z } from "zod";

import { AUTH_CONSTANTS } from "../../shared/constants/auth.constants";

export const registerSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address").max(254),
  password: z
    .string()
    .min(AUTH_CONSTANTS.PASSWORD_MIN_LENGTH)
    .max(AUTH_CONSTANTS.PASSWORD_MAX_LENGTH),
  displayName: z
    .string()
    .trim()
    .min(AUTH_CONSTANTS.DISPLAY_NAME_MIN_LENGTH)
    .max(AUTH_CONSTANTS.DISPLAY_NAME_MAX_LENGTH),
});

export const loginSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address").max(254),
  password: z.string().min(1, "Password is required"),
});

export type RegisterRequest = z.infer<typeof registerSchema>;
export type LoginRequest = z.infer<typeof loginSchema>;
