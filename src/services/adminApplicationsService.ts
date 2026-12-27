// src/services/adminApplicationsService.ts
import { http } from "@/shared/api/http";
import { Paginated } from "@/shared/types/api";
import type {
  AdminApplicationDetail,
  AdminApplicationList,
  AdminApplicationsQuery,
  PatchedAdminApplicationDetail,
} from "@/shared/types/requests";

export const adminApplicationsService = {
  list: (params?: AdminApplicationsQuery) =>
    http
      .get<Paginated<AdminApplicationList>>("/api/v1/admin/applications/", { params })
      .then((r) => r.data),

  detail: (id: number) =>
    http
      .get<AdminApplicationDetail>(`/api/v1/admin/applications/${id}/`)
      .then((r) => r.data),

  patch: (id: number, data: PatchedAdminApplicationDetail) =>
    http
      .patch<AdminApplicationDetail>(`/api/v1/admin/applications/${id}/`, data)
      .then((r) => r.data),

  controlZones: () =>
    http
      .get<Record<string, unknown>>("/api/v1/admin/applications/control-zones/")
      .then((r) => r.data),

  remind: (id: number) =>
    http
      .post<void>(`/api/v1/admin/applications/${id}/remind/`)
      .then((r) => r.data),

  notifyCurator: (id: number) =>
    http
      .post<AdminApplicationDetail>(
        `/api/v1/admin/applications/${id}/notify-curator/`,
      )
      .then((r) => r.data),
};