// ============================================================
// STORES
// ============================================================

import { http } from "@/shared/api/http";
import { Paginated } from "@/shared/types/api";
import { StoreCreateUpdate, StoreDetail, StoreList, StoresQuery } from "@/shared/types/stores";

export const storesService = {
  list: (params?: StoresQuery) =>
    http
      .get<Paginated<StoreList>>("/api/v1/admin/stores/", { params })
      .then((r) => r.data),

  detail: (id: number) =>
    http.get<StoreDetail>(`/api/v1/admin/stores/${id}/`).then((r) => r.data),

  create: (data: StoreCreateUpdate) =>
    http.post<StoreCreateUpdate>("/api/v1/admin/stores/", data).then((r) => r.data),

  update: (id: number, data: StoreCreateUpdate) =>
    http
      .put<StoreCreateUpdate>(`/api/v1/admin/stores/${id}/`, data)
      .then((r) => r.data),

  patch: (id: number, data: Partial<StoreCreateUpdate>) =>
    http
      .patch<StoreCreateUpdate>(`/api/v1/admin/stores/${id}/`, data)
      .then((r) => r.data),

  destroy: (id: number) =>
    http.delete<void>(`/api/v1/admin/stores/${id}/`).then((r) => r.data),

  qr: (id: number) =>
    http.get<StoreDetail>(`/api/v1/admin/stores/${id}/qr/`).then((r) => r.data),
};