import { prisma } from "../../database";

export async function findPublishedMissionsByCaseId(caseId: string) {
  return prisma.mission.findMany({
    where: {
      caseId,
      case: {
        isPublished: true,
      },
    },
    select: {
      id: true,
      caseId: true,
      order: true,
      title: true,
      briefing: true,
      ruleSetKey: true,
    },
    orderBy: {
      order: "asc",
    },
  });
}

export async function findPublishedMissionById(id: string) {
  return prisma.mission.findFirst({
    where: {
      id,
      case: {
        isPublished: true,
      },
    },
    select: {
      id: true,
      caseId: true,
      order: true,
      title: true,
      briefing: true,
      ruleSetKey: true,
      evidenceItems: {
        select: {
          id: true,
          key: true,
          title: true,
          description: true,
          contentType: true,
          contentUrl: true,
          order: true,
        },
        orderBy: {
          order: "asc",
        },
      },
      sourceArtifacts: {
        select: {
          id: true,
          key: true,
          name: true,
          authorName: true,
          publishDate: true,
          domain: true,
          credibilityMetadata: true,
          order: true,
        },
        orderBy: {
          order: "asc",
        },
      },
    },
  });
}
