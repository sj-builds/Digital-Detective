import jwt, { type SignOptions } from "jsonwebtoken";

import { jwtConfig } from "../config/jwt";
import type { AccessTokenPayload } from "../features/auth/auth.types";

export function generateAccessToken(
  payload: AccessTokenPayload,
): string {
  const options: SignOptions = {
    algorithm: jwtConfig.algorithm,
    expiresIn: jwtConfig.accessTokenTtlSeconds,
    issuer: "DigitalDetective",
    audience: "DigitalDetectiveClient",
  };

  return jwt.sign(payload, jwtConfig.privateKey, options);
}

export function verifyAccessToken(
  token: string,
): AccessTokenPayload {
  const decoded = jwt.verify(token, jwtConfig.publicKey, {
    algorithms: [jwtConfig.algorithm],
    issuer: "DigitalDetective",
    audience: "DigitalDetectiveClient",
  });

  if (
    typeof decoded === "string" ||
    typeof decoded.sub !== "string" ||
    typeof decoded.sessionId !== "string" ||
    typeof decoded.role !== "string"
  ) {
    throw new Error("Invalid access token payload");
  }

  return {
    sub: decoded.sub,
    sessionId: decoded.sessionId,
    role: decoded.role as AccessTokenPayload["role"],
  };
}
