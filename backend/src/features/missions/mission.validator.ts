import { z } from "zod";

export const caseMissionsParamsSchema = z.object({
  caseId: z.string().min(1, "Case ID is required"),
});

export const missionIdParamsSchema = z.object({
  id: z.string().min(1, "Mission ID is required"),
});
