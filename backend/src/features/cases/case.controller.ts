import type { Request, Response } from "express";

import * as caseService from "./case.service";
import {
  listCasesSchema,
} from "./case.validator";

export async function getCasesController(
  req: Request,
  res: Response,
): Promise<void> {
  const query = listCasesSchema.parse(req.query);

  const result = await caseService.getCases(query);

  res.status(200).json({
    success: true,
    data: result,
  });
}

export async function getCaseByIdController(
  req: Request,
  res: Response,
): Promise<void> {
  const caseId = req.params.id!;

  const caseData = await caseService.getCaseById(caseId);

  res.status(200).json({
    success: true,
    data: {
      case: caseData,
    },
  });
}
