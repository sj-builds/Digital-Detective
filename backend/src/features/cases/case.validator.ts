import { z } from "zod";

export const listCasesSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
  difficulty: z.enum(["BEGINNER", "INTERMEDIATE", "ADVANCED"]).optional(),
});

export const caseIdSchema = z.object({
  id: z.string().min(1, "Case ID is required"),
});

export type ListCasesQuery = z.infer<typeof listCasesSchema>;
