// src/services/adminUsersService.ts
import { http } from "@/shared/api/http";
import { InviteLinkResponse } from "@/shared/types/auth";


export const adminUsersService = {
  resendInvite: (userId: number) =>
    http
      .post<void>(`/api/v1/admin/users/${userId}/resend-invite/`)
      .then((r) => r.data),

  inviteLink: (userId: number) =>
    http
      .get<InviteLinkResponse>(`/api/v1/admin/users/${userId}/invite-link/`)
      .then((r) => r.data),

  block: (userId: number) =>
    http.post<void>(`/api/v1/admin/users/${userId}/block/`).then((r) => r.data),

  unblock: (userId: number) =>
    http.post<void>(`/api/v1/admin/users/${userId}/unblock/`).then((r) => r.data),

  archive: (userId: number) =>
    http.post<void>(`/api/v1/admin/users/${userId}/archive/`).then((r) => r.data),

  restore: (userId: number) =>
    http.post<void>(`/api/v1/admin/users/${userId}/restore/`).then((r) => r.data),
};