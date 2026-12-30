import { prisma } from "../../database";

export async function findUserProfile(userId: string) {
  return prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      email: true,
      displayName: true,
      role: true,
      isActive: true,
      createdAt: true,
      updatedAt: true,
      lastLoginAt: true,
      settings: {
        select: {
          reducedMotion: true,
          highContrast: true,
          leaderboardOptOut: true,
          emailNotifications: true,
        },
      },
    },
  });
}

export async function updateUserProfile(
  userId: string,
  displayName: string,
) {
  return prisma.user.update({
    where: { id: userId },
    data: { displayName },
    select: {
      id: true,
      email: true,
      displayName: true,
      role: true,
      isActive: true,
      createdAt: true,
      updatedAt: true,
      lastLoginAt: true,
    },
  });
}
