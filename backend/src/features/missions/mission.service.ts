import { NotFoundError } from "../../shared/errors/AppError";
import * as missionRepository from "./mission.repository";

export async function getMissionsByCaseId(caseId: string) {
  const missions =
    await missionRepository.findPublishedMissionsByCaseId(caseId);

  if (missions.length === 0) {
    throw new NotFoundError("No published missions found for this case");
  }

  return {
    missions,
    total: missions.length,
  };
}

export async function getMissionById(id: string) {
  const mission =
    await missionRepository.findPublishedMissionById(id);

  if (!mission) {
    throw new NotFoundError("Mission not found");
  }

  return mission;
}
