import type { Request, Response } from "express";

import * as missionService from "./mission.service";

export async function getMissionsByCaseIdController(
  req: Request,
  res: Response,
): Promise<void> {
  const caseId = req.params.caseId!;

  const result = await missionService.getMissionsByCaseId(caseId);

  res.status(200).json({
    success: true,
    data: result,
  });
}

export async function getMissionByIdController(
  req: Request,
  res: Response,
): Promise<void> {
  const missionId = req.params.id!;

  const mission = await missionService.getMissionById(missionId);

  res.status(200).json({
    success: true,
    data: {
      mission,
    },
  });
}
