import { CaseDifficulty, Prisma } from "@prisma/client";

import { prisma } from "../../database";

interface FindCasesParams {
  page: number;
  limit: number;
  difficulty?: CaseDifficulty;
}

export async function findPublishedCases(params: FindCasesParams) {
  const { page, limit, difficulty } = params;

  const where: Prisma.CaseWhereInput = {
    isPublished: true,
    ...(difficulty ? { difficulty } : {}),
  };

  const [cases, total] = await prisma.$transaction([
    prisma.case.findMany({
      where,
      select: {
        id: true,
        slug: true,
        title: true,
        synopsis: true,
        difficulty: true,
        estimatedMinutes: true,
        createdAt: true,
        _count: {
          select: {
            missions: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.case.count({ where }),
  ]);

  return {
    cases,
    total,
  };
}

export async function findPublishedCaseById(id: string) {
  return prisma.case.findFirst({
    where: {
      id,
      isPublished: true,
    },
    select: {
      id: true,
      slug: true,
      title: true,
      synopsis: true,
      difficulty: true,
      estimatedMinutes: true,
      createdAt: true,
      updatedAt: true,
      missions: {
        select: {
          id: true,
          order: true,
          title: true,
        },
        orderBy: {
          order: "asc",
        },
      },
    },
  });
}
