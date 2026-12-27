// ============================================================
// ORGANIZATION MEMBERS
// ============================================================

import { http } from "@/shared/api/http";
import { Paginated } from "@/shared/types/api";
import { MembersQuery, OrganizationMember } from "@/shared/types/organisations";

export const membersService = {
  list: (params?: MembersQuery) =>
    http
      .get<Paginated<OrganizationMember>>("/api/v1/admin/members/", { params })
      .then((r) => r.data),

  detail: (id: number) =>
    http.get<OrganizationMember>(`/api/v1/admin/members/${id}/`).then((r) => r.data),

  create: (data: OrganizationMember) =>
    http.post<OrganizationMember>("/api/v1/admin/members/", data).then((r) => r.data),

  update: (id: number, data: OrganizationMember) =>
    http
      .put<OrganizationMember>(`/api/v1/admin/members/${id}/`, data)
      .then((r) => r.data),

  patch: (id: number, data: Partial<OrganizationMember>) =>
    http
      .patch<OrganizationMember>(`/api/v1/admin/members/${id}/`, data)
      .then((r) => r.data),

  destroy: (id: number) =>
    http.delete<void>(`/api/v1/admin/members/${id}/`).then((r) => r.data),
};
