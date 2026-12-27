// ============================================================
// CONTRACTS
// ============================================================

import { http } from "@/shared/api/http";
import { Paginated } from "@/shared/types/api";
import { Contract, ContractsQuery } from "@/shared/types/contracts";

export const contractsService = {
  list: (params?: ContractsQuery) =>
    http
      .get<Paginated<Contract>>("/api/v1/admin/contracts/", { params })
      .then((r) => r.data),

  detail: (id: number) =>
    http.get<Contract>(`/api/v1/admin/contracts/${id}/`).then((r) => r.data),

  create: (data: Contract) =>
    http.post<Contract>("/api/v1/admin/contracts/", data).then((r) => r.data),

  update: (id: number, data: Contract) =>
    http.put<Contract>(`/api/v1/admin/contracts/${id}/`, data).then((r) => r.data),

  patch: (id: number, data: Partial<Contract>) =>
    http.patch<Contract>(`/api/v1/admin/contracts/${id}/`, data).then((r) => r.data),

  destroy: (id: number) =>
    http.delete<void>(`/api/v1/admin/contracts/${id}/`).then((r) => r.data),
};