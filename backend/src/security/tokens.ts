import { jwtConfig } from "../config/jwt";
import { generateSecureToken, hashToken } from "./crypto";

export interface GeneratedRefreshToken {
  token: string;
  tokenHash: string;
  expiresAt: Date;
}

export function generateRefreshToken(): GeneratedRefreshToken {
  const token = generateSecureToken();

  const expiresAt = new Date(
    Date.now() + jwtConfig.refreshTokenTtlSeconds * 1000,
  );

  return {
    token,
    tokenHash: hashToken(token),
    expiresAt,
  };
}

export function verifyRefreshTokenHash(
  token: string,
  storedHash: string,
): boolean {
  return hashToken(token) === storedHash;
}
