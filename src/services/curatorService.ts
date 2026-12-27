// ============================================================
// CURATORS
// ============================================================

import { http } from "@/shared/api/http";
import { Paginated } from "@/shared/types/api";
import { CopyEmailsRequest, CopyEmailsResponse, CuratorDetail, CuratorList, CuratorsExportQuery, CuratorsQuery } from "@/shared/types/curators";

export const curatorsService = {
  list: (params?: CuratorsQuery) =>
    http
      .get<Paginated<CuratorList>>("/api/v1/admin/curators/", { params })
      .then((r) => r.data),

  detail: (id: number) =>
    http.get<CuratorDetail>(`/api/v1/admin/curators/${id}/`).then((r) => r.data),

  activities: (id: number) =>
    http.get<CuratorList>(`/api/v1/admin/curators/${id}/activities/`).then((r) => r.data),

  beneficiaries: (id: number) =>
    http.get<CuratorList>(`/api/v1/admin/curators/${id}/beneficiaries/`).then((r) => r.data),

  qr: (id: number) =>
    http.get<CuratorList>(`/api/v1/admin/curators/${id}/qr/`).then((r) => r.data),

  stores: (id: number) =>
    http.get<CuratorList>(`/api/v1/admin/curators/${id}/stores/`).then((r) => r.data),

  surveys: (id: number) =>
    http.get<CuratorList>(`/api/v1/admin/curators/${id}/surveys/`).then((r) => r.data),

  copyEmails: (data: CopyEmailsRequest) =>
    http
      .post<CopyEmailsResponse>("/api/v1/admin/curators/copy-emails/", data)
      .then((r) => r.data),

  export: (params?: CuratorsExportQuery) =>
    http
      .get<CuratorList>("/api/v1/admin/curators/export/", { params })
      .then((r) => r.data),
};
