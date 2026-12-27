// src/services/distributionsService.ts
import { http } from "@/shared/api/http";
import { AdminDistributionList } from "@/shared/types/adminDistributionList";
import { Paginated } from "@/shared/types/api";
import { AddApplicationsToDistributionPayload, DistributionAttachmentPayload, DistributionInfoLetterPayload } from "@/shared/types/attachments";
import { AdminDistributionsQuery, DistributionCreateRequest, DistributionCreateResponse, DistributionDetail, DistributionList, PatchedDistributionDetail } from "@/shared/types/distributions";


export const distributionsService = {
  // PWA
  list: (params?: { ordering?: string; page?: number; search?: string }) =>
    http
      .get<Paginated<DistributionList>>("/api/v1/pwa/distributions/", { params })
      .then((r) => r.data),

  detail: (id: number | string) =>
    http
      .get<DistributionDetail>(`/api/v1/pwa/distributions/${id}/`)
      .then((r) => r.data),

  create: (data: DistributionCreateRequest) =>
    http
      .post<DistributionCreateResponse>("/api/v1/pwa/distributions/", data)
      .then((r) => r.data),

  patch: (id: number | string, data: PatchedDistributionDetail) =>
    http
      .patch<DistributionDetail>(`/api/v1/pwa/distributions/${id}/`, data)
      .then((r) => r.data),

  destroy: (id: number | string) =>
    http.delete<void>(`/api/v1/pwa/distributions/${id}/`).then((r) => r.data),

  markApplication: (id: number | string, data: AddApplicationsToDistributionPayload
  ) =>
    http
      .post<DistributionDetail>(
        `/api/v1/pwa/distributions/${id}/applications/`,
        data,
      )
      .then((r) => r.data),

  attachment: (id: number | string, data: DistributionAttachmentPayload) => {
    const form = new FormData();
    form.append("kind", data.kind);
    form.append("file", data.file);
    return http
      .post<DistributionDetail>(`/api/v1/pwa/distributions/${id}/attachments/`, form)
      .then((r) => r.data);
  },

  infoLetter: (id: number | string, data: DistributionInfoLetterPayload) => {
    const form = new FormData();
    form.append("weight_kg", data.weight_kg);
    form.append("purpose", data.purpose);
    form.append("file", data.file);
    if (data.partner_name) form.append("partner_name", data.partner_name);
    if (data.comment) form.append("comment", data.comment);
    return http
      .post<DistributionDetail>(`/api/v1/pwa/distributions/${id}/info-letter/`, form)
      .then((r) => r.data);
  },

  submit: (id: number | string) =>
    http
      .post<DistributionDetail>(`/api/v1/pwa/distributions/${id}/submit/`)
      .then((r) => r.data),

  // Admin
  adminList: (params?: AdminDistributionsQuery) =>
    http
      .get<Paginated<AdminDistributionList>>(
        "/api/v1/admin/reports/distributions/",
        { params },
      )
      .then((r) => r.data),

  adminDetail: (id: number) =>
    http
      .get<AdminDistributionList>(
        `/api/v1/admin/reports/distributions/${id}/`,
      )
      .then((r) => r.data),

  adminVerifications: (id: number) =>
    http
      .get<AdminDistributionList>(
        `/api/v1/admin/reports/distributions/${id}/verifications/`,
      )
      .then((r) => r.data),

  adminVerify: (id: number, data?: Record<string, unknown>) =>
    http
      .post<AdminDistributionList>(
        `/api/v1/admin/reports/distributions/${id}/verify/`,
        data,
      )
      .then((r) => r.data),

  adminZero: (id: number, data?: Record<string, unknown>) =>
    http
      .post<AdminDistributionList>(
        `/api/v1/admin/reports/distributions/${id}/zero/`,
        data,
      )
      .then((r) => r.data),

  adminManual: (data: Record<string, unknown>) =>
    http
      .post<void>("/api/v1/admin/reports/distributions/manual/", data)
      .then((r) => r.data),
};