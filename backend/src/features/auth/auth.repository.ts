import { prisma } from "../../database";

import type { RegisterInput } from "./auth.types";

export async function findUserByEmail(email: string) {
  return prisma.user.findUnique({ where: { email } });
}

export async function findUserById(id: string) {
  return prisma.user.findUnique({ where: { id } });
}

export async function createUser(input: RegisterInput, passwordHash: string) {
  return prisma.user.create({
    data: {
      email: input.email,
      passwordHash,
      displayName: input.displayName,
    },
  });
}

export async function createSession(
  userId: string,
  expiresAt: Date,
  userAgent?: string,
  ipAddress?: string,
) {
  return prisma.session.create({
    data: { userId, expiresAt, userAgent, ipAddress },
  });
}

export async function createRefreshToken(
  sessionId: string,
  tokenHash: string,
  expiresAt: Date,
  previousTokenId?: string,
) {
  return prisma.refreshToken.create({
    data: { sessionId, tokenHash, expiresAt, previousTokenId },
  });
}

export async function findRefreshTokenByHash(tokenHash: string) {
  return prisma.refreshToken.findUnique({
    where: { tokenHash },
    include: {
      session: {
        include: { user: true },
      },
    },
  });
}

export async function rotateRefreshToken(
  oldTokenId: string,
  sessionId: string,
  newTokenHash: string,
  expiresAt: Date,
) {
  return prisma.$transaction(async (tx) => {
    const revoked = await tx.refreshToken.updateMany({
      where: {
        id: oldTokenId,
        sessionId,
        revokedAt: null,
        expiresAt: { gt: new Date() },
      },
      data: { revokedAt: new Date() },
    });

    if (revoked.count !== 1) {
      throw new Error("REFRESH_TOKEN_ALREADY_USED");
    }

    return tx.refreshToken.create({
      data: {
        sessionId,
        tokenHash: newTokenHash,
        expiresAt,
        previousTokenId: oldTokenId,
      },
    });
  });
}

export async function revokeRefreshToken(id: string) {
  return prisma.refreshToken.update({
    where: { id },
    data: { revokedAt: new Date() },
  });
}

export async function revokeSession(sessionId: string) {
  return prisma.session.update({
    where: { id: sessionId },
    data: { revokedAt: new Date() },
  });
}

export async function updateLastLogin(userId: string) {
  return prisma.user.update({
    where: { id: userId },
    data: { lastLoginAt: new Date() },
  });
}
