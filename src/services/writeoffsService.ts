// src/services/writeoffsService.ts
import { http } from "@/shared/api/http";
import { Paginated } from "@/shared/types/api";
import { AdminWriteOffList, AdminWriteOffsQuery, PatchedWriteOffList, WriteOffCreateRequest, WriteOffCreateResponse, WriteOffList } from "@/shared/types/writeOffs";


export const writeoffsService = {
  list: (params?: { ordering?: string; page?: number; search?: string }) =>
    http
      .get<Paginated<WriteOffList>>("/api/v1/pwa/writeoffs/", { params })
      .then((r) => r.data),

  detail: (id: number | string) =>
    http
      .get<WriteOffList>(`/api/v1/pwa/writeoffs/${id}/`)
      .then((r) => r.data),

  create: (data: WriteOffCreateRequest) => {
    const form = new FormData();
    form.append("date", data.date);
    form.append("weight", data.weight);
    data.reasons.forEach((r) => form.append("reasons", String(r)));
    form.append("photo", data.photo);
    return http
      .post<WriteOffCreateResponse>("/api/v1/pwa/writeoffs/", form)
      .then((r) => r.data);
  },

  patch: (id: number | string, data: PatchedWriteOffList) =>
    http
      .patch<WriteOffList>(`/api/v1/pwa/writeoffs/${id}/`, data)
      .then((r) => r.data),

  destroy: (id: number | string) =>
    http.delete<void>(`/api/v1/pwa/writeoffs/${id}/`).then((r) => r.data),

  // Admin
  adminList: (params?: AdminWriteOffsQuery) =>
    http
      .get<Paginated<AdminWriteOffList>>(
        "/api/v1/admin/reports/writeoffs/",
        { params },
      )
      .then((r) => r.data),

  adminDetail: (id: number) =>
    http
      .get<AdminWriteOffList>(`/api/v1/admin/reports/writeoffs/${id}/`)
      .then((r) => r.data),

  adminVerifications: (id: number) =>
    http
      .get<AdminWriteOffList>(
        `/api/v1/admin/reports/writeoffs/${id}/verifications/`,
      )
      .then((r) => r.data),

  adminVerify: (id: number, data?: Record<string, unknown>) =>
    http
      .post<AdminWriteOffList>(
        `/api/v1/admin/reports/writeoffs/${id}/verify/`,
        data,
      )
      .then((r) => r.data),

  adminZero: (id: number, data?: Record<string, unknown>) =>
    http
      .post<AdminWriteOffList>(
        `/api/v1/admin/reports/writeoffs/${id}/zero/`,
        data,
      )
      .then((r) => r.data),

  adminManual: (data: Record<string, unknown>) =>
    http
      .post<void>("/api/v1/admin/reports/writeoffs/manual/", data)
      .then((r) => r.data),
};