import { CaseDifficulty } from "@prisma/client";

import { NotFoundError } from "../../shared/errors/AppError";
import * as caseRepository from "./case.repository";
import type { ListCasesQuery } from "./case.validator";

export async function getCases(input: ListCasesQuery) {
  const { page, limit, difficulty } = input;

  const { cases, total } = await caseRepository.findPublishedCases({
    page,
    limit,
    difficulty: difficulty as CaseDifficulty | undefined,
  });

  return {
    cases,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
}

export async function getCaseById(id: string) {
  const caseData = await caseRepository.findPublishedCaseById(id);

  if (!caseData) {
    throw new NotFoundError("Case not found");
  }

  return caseData;
}
