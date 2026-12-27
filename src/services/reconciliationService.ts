// src/services/reconciliationService.ts
import { http } from "@/shared/api/http";
import { ReconciliationResponse } from "@/shared/types/reconsiliations";


export const reconciliationService = {
  get: (year?: number) =>
    http
      .get<ReconciliationResponse>("/api/v1/pwa/reconciliation/", {
        params: year ? { year } : undefined,
      })
      .then((r) => r.data),
};