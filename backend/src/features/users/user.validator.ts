import { z } from "zod";

export const updateProfileSchema = z.object({
  displayName: z
    .string()
    .trim()
    .min(2, "Display name must contain at least 2 characters")
    .max(50, "Display name cannot exceed 50 characters"),
});

export type UpdateProfileRequest = z.infer<typeof updateProfileSchema>;
