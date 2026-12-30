import { Prisma } from "@prisma/client";

import { jwtConfig } from "../../config/jwt";
import {
  AUTH_CONSTANTS,
  AUTH_ERRORS,
} from "../../shared/constants/auth.constants";
import {
  AuthError,
  ConflictError,
  ValidationError,
} from "../../shared/errors/AppError";

import {
  comparePassword,
  generateAccessToken,
  generateRefreshToken,
  hashPassword,
  hashToken,
} from "../../security";

import * as authRepository from "./auth.repository";

import type {
  AuthTokens,
  AuthUser,
  LoginInput,
  RegisterInput,
} from "./auth.types";

function toAuthUser(user: {
  id: string;
  email: string;
  displayName: string;
  role: AuthUser["role"];
  isActive: boolean;
}): AuthUser {
  return {
    id: user.id,
    email: user.email,
    displayName: user.displayName,
    role: user.role,
    isActive: user.isActive,
  };
}

async function createAuthSession(
  user: AuthUser,
  userAgent?: string,
  ipAddress?: string,
): Promise<AuthTokens> {
  const sessionExpiresAt = new Date(
    Date.now() + jwtConfig.refreshTokenTtlSeconds * 1000,
  );

  const session = await authRepository.createSession(
    user.id,
    sessionExpiresAt,
    userAgent,
    ipAddress,
  );

  const refresh = generateRefreshToken();

  await authRepository.createRefreshToken(
    session.id,
    refresh.tokenHash,
    refresh.expiresAt,
  );

  const accessToken = generateAccessToken({
    sub: user.id,
    role: user.role,
    sessionId: session.id,
  });

  return {
    accessToken,
    refreshToken: refresh.token,
    expiresIn: jwtConfig.accessTokenTtlSeconds,
  };
}

export async function register(
  input: RegisterInput,
  userAgent?: string,
  ipAddress?: string,
): Promise<{ user: AuthUser; tokens: AuthTokens }> {
  const email = input.email.trim().toLowerCase();
  const displayName = input.displayName.trim();

  if (input.password.length < AUTH_CONSTANTS.PASSWORD_MIN_LENGTH) {
    throw new ValidationError("Password is too short");
  }

  if (input.password.length > AUTH_CONSTANTS.PASSWORD_MAX_LENGTH) {
    throw new ValidationError("Password is too long");
  }

  if (
    displayName.length < AUTH_CONSTANTS.DISPLAY_NAME_MIN_LENGTH ||
    displayName.length > AUTH_CONSTANTS.DISPLAY_NAME_MAX_LENGTH
  ) {
    throw new ValidationError("Display name length is invalid");
  }

  const existingUser = await authRepository.findUserByEmail(email);

  if (existingUser) {
    throw new ConflictError(AUTH_ERRORS.EMAIL_ALREADY_EXISTS);
  }

  const passwordHash = await hashPassword(input.password);

  let createdUser;

  try {
    createdUser = await authRepository.createUser(
      { email, password: input.password, displayName },
      passwordHash,
    );
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      throw new ConflictError(AUTH_ERRORS.EMAIL_ALREADY_EXISTS);
    }

    throw error;
  }

  const user = toAuthUser(createdUser);
  const tokens = await createAuthSession(user, userAgent, ipAddress);

  return { user, tokens };
}

export async function login(
  input: LoginInput,
  userAgent?: string,
  ipAddress?: string,
): Promise<{ user: AuthUser; tokens: AuthTokens }> {
  const email = input.email.trim().toLowerCase();
  const existingUser = await authRepository.findUserByEmail(email);

  if (!existingUser) {
    throw new AuthError(AUTH_ERRORS.INVALID_CREDENTIALS);
  }

  if (!existingUser.isActive) {
    throw new AuthError(AUTH_ERRORS.ACCOUNT_DISABLED);
  }

  const passwordMatches = await comparePassword(
    input.password,
    existingUser.passwordHash,
  );

  if (!passwordMatches) {
    throw new AuthError(AUTH_ERRORS.INVALID_CREDENTIALS);
  }

  await authRepository.updateLastLogin(existingUser.id);

  const user = toAuthUser(existingUser);
  const tokens = await createAuthSession(user, userAgent, ipAddress);

  return { user, tokens };
}

export async function refresh(refreshToken: string): Promise<AuthTokens> {
  if (!refreshToken) {
    throw new AuthError(AUTH_ERRORS.INVALID_REFRESH_TOKEN);
  }

  const storedToken = await authRepository.findRefreshTokenByHash(
    hashToken(refreshToken),
  );

  if (!storedToken) {
    throw new AuthError(AUTH_ERRORS.INVALID_REFRESH_TOKEN);
  }

  const now = new Date();

  if (
    storedToken.revokedAt ||
    storedToken.expiresAt <= now ||
    storedToken.session.revokedAt ||
    storedToken.session.expiresAt <= now ||
    !storedToken.session.user.isActive
  ) {
    throw new AuthError(AUTH_ERRORS.INVALID_REFRESH_TOKEN);
  }

  const nextRefresh = generateRefreshToken();

  try {
    await authRepository.rotateRefreshToken(
      storedToken.id,
      storedToken.sessionId,
      nextRefresh.tokenHash,
      nextRefresh.expiresAt,
    );
  } catch {
    throw new AuthError(AUTH_ERRORS.INVALID_REFRESH_TOKEN);
  }

  const user = toAuthUser(storedToken.session.user);

  const accessToken = generateAccessToken({
    sub: user.id,
    role: user.role,
    sessionId: storedToken.sessionId,
  });

  return {
    accessToken,
    refreshToken: nextRefresh.token,
    expiresIn: jwtConfig.accessTokenTtlSeconds,
  };
}

export async function logout(refreshToken: string): Promise<void> {
  if (!refreshToken) {
    return;
  }

  const storedToken = await authRepository.findRefreshTokenByHash(
    hashToken(refreshToken),
  );

  if (!storedToken || storedToken.revokedAt) {
    return;
  }

  await authRepository.revokeSession(storedToken.sessionId);
}
