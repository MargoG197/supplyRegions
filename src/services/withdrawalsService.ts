// src/services/withdrawalsService.ts
import { http } from "@/shared/api/http";
import { Paginated } from "@/shared/types/api";
import { WithdrawalAttachmentPayload } from "@/shared/types/attachments";
import { AdminWithdrawalList, AdminWithdrawalsQuery, PatchedWithdrawalDetail, WithdrawalCreateRequest, WithdrawalCreateResponse, WithdrawalDetail, WithdrawalList } from "@/shared/types/withdrawals";


export const withdrawalsService = {
  list: (params?: { ordering?: string; page?: number; search?: string }) =>
    http
      .get<Paginated<WithdrawalList>>("/api/v1/pwa/withdrawals/", { params })
      .then((r) => r.data),

  detail: (id: number | string) =>
    http
      .get<WithdrawalDetail>(`/api/v1/pwa/withdrawals/${id}/`)
      .then((r) => r.data),

  create: (data: WithdrawalCreateRequest) =>
    http
      .post<WithdrawalCreateResponse>("/api/v1/pwa/withdrawals/", data)
      .then((r) => r.data),

  patch: (id: number | string, data: PatchedWithdrawalDetail) =>
    http
      .patch<WithdrawalDetail>(`/api/v1/pwa/withdrawals/${id}/`, data)
      .then((r) => r.data),

  destroy: (id: number | string) =>
    http.delete<void>(`/api/v1/pwa/withdrawals/${id}/`).then((r) => r.data),

  attachment: (id: number | string, data: WithdrawalAttachmentPayload) => {
    const form = new FormData();
    form.append("kind", data.kind);
    form.append("file", data.file);
    return http
      .post<WithdrawalDetail>(`/api/v1/pwa/withdrawals/${id}/attachments/`, form)
      .then((r) => r.data);
  },

  submit: (id: number | string) =>
    http
      .post<WithdrawalDetail>(`/api/v1/pwa/withdrawals/${id}/submit/`)
      .then((r) => r.data),

  // Admin
  adminList: (params?: AdminWithdrawalsQuery) =>
    http
      .get<Paginated<AdminWithdrawalList>>(
        "/api/v1/admin/reports/withdrawals/",
        { params },
      )
      .then((r) => r.data),

  adminDetail: (id: number) =>
    http
      .get<AdminWithdrawalList>(
        `/api/v1/admin/reports/withdrawals/${id}/`,
      )
      .then((r) => r.data),

  adminVerifications: (id: number) =>
    http
      .get<AdminWithdrawalList>(
        `/api/v1/admin/reports/withdrawals/${id}/verifications/`,
      )
      .then((r) => r.data),

  adminVerify: (id: number, data?: Record<string, unknown>) =>
    http
      .post<AdminWithdrawalList>(
        `/api/v1/admin/reports/withdrawals/${id}/verify/`,
        data,
      )
      .then((r) => r.data),

  adminZero: (id: number, data?: Record<string, unknown>) =>
    http
      .post<AdminWithdrawalList>(
        `/api/v1/admin/reports/withdrawals/${id}/zero/`,
        data,
      )
      .then((r) => r.data),

  adminManual: (data: Record<string, unknown>) =>
    http
      .post<void>("/api/v1/admin/reports/withdrawals/manual/", data)
      .then((r) => r.data),
};