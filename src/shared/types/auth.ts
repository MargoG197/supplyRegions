// Auth /api/v1/auth/ — snake_case, как в API
import type { CuratorRole, UserStatus } from './enums';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface TokenPair {
  access: string;
  refresh: string;
}

export interface RefreshRequest {
  refresh: string;
}

export interface LogoutRequest {
  refresh: string;
}

export interface PasswordResetRequest {
  email: string;
}

export interface PasswordResetConfirmRequest {
  token: string;
  new_password: string;
}

export interface InviteAcceptRequest {
  token: string;
  new_password: string;
}

/** 400 — ошибки валидации Django */
export type ValidationError = Record<string, string[]> | { detail: string };

/** 410 — токен инвайта/сброса протух */
export interface GoneError {
  detail: string;
}


export interface AuthUser {
  id: number;
  email: string;
  full_name: string;
  role: CuratorRole;
  status?: UserStatus;
  is_archived?: boolean;
}

export interface JwtPayload {
  user_id?: number;
  email?: string;
  role?: CuratorRole;
  exp?: number;
  iat?: number;
}

export interface InviteLinkResponse {
  url: string;
}