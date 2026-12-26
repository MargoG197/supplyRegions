import { http } from '@/shared/api/http';
import {
  InviteAcceptRequest, LoginRequest,
  PasswordResetConfirmRequest, PasswordResetRequest,
  RefreshRequest, TokenPair
} from '@/shared/types/auth';


export const authService = {
  login: (data: LoginRequest) =>
    http.post<TokenPair>('/api/v1/auth/login/', data).then((r) => r.data),

  refresh: (data: RefreshRequest) =>
    http.post<TokenPair>('/api/v1/auth/refresh/', data).then((r) => r.data),

  logout: (data: { refresh: string }) =>
    http.post<void>('/api/v1/auth/logout/', data).then((r) => r.data),

  passwordResetRequest: (data: PasswordResetRequest) =>
    http.post<void>('/api/v1/auth/password-reset/request/', data).then((r) => r.data),

  passwordResetConfirm: (data: PasswordResetConfirmRequest) =>
    http.post<void>('/api/v1/auth/password-reset/confirm/', data).then((r) => r.data),

  inviteAccept: (data: InviteAcceptRequest) =>
    http.post<void>('/api/v1/auth/invites/accept/', data).then((r) => r.data),
};