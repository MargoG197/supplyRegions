// ============================================================
// ORGANIZATIONS
// ============================================================

import { http } from "@/shared/api/http";
import { Paginated } from "@/shared/types/api";
import { OrganizationDetail, OrganizationList, OrganizationsQuery } from "@/shared/types/organisations";

export const organizationsService = {
  list: (params?: OrganizationsQuery) =>
    http
      .get<Paginated<OrganizationList>>("/api/v1/admin/organizations/", { params })
      .then((r) => r.data),

  detail: (id: number) =>
    http
      .get<OrganizationDetail>(`/api/v1/admin/organizations/${id}/`)
      .then((r) => r.data),

  create: (data: OrganizationDetail) =>
    http
      .post<OrganizationDetail>("/api/v1/admin/organizations/", data)
      .then((r) => r.data),

  update: (id: number, data: OrganizationDetail) =>
    http
      .put<OrganizationDetail>(`/api/v1/admin/organizations/${id}/`, data)
      .then((r) => r.data),

  patch: (id: number, data: Partial<OrganizationDetail>) =>
    http
      .patch<OrganizationDetail>(`/api/v1/admin/organizations/${id}/`, data)
      .then((r) => r.data),

  destroy: (id: number) =>
    http.delete<void>(`/api/v1/admin/organizations/${id}/`).then((r) => r.data),

  block: (id: number) =>
    http.post<void>(`/api/v1/admin/organizations/${id}/block/`).then((r) => r.data),

  unblock: (id: number) =>
    http.post<void>(`/api/v1/admin/organizations/${id}/unblock/`).then((r) => r.data),

  survey: (id: number, data?: OrganizationDetail) =>
    http
      .post<OrganizationDetail>(`/api/v1/admin/organizations/${id}/survey/`, data)
      .then((r) => r.data),

  createUser: (orgId: number, memberId: number) =>
    http
      .post<void>(
        `/api/v1/admin/organizations/${orgId}/members/${memberId}/create-user/`,
      )
      .then((r) => r.data),
};
