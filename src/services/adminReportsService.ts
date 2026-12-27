// src/services/adminReportsService.ts
import { http } from "@/shared/api/http";

export const adminReportsService = {
  summary: (params?: Record<string, unknown>) =>
    http
      .get<Record<string, unknown>>("/api/v1/admin/reports/summary/", { params })
      .then((r) => r.data),

  summaryDrilldown: (params?: Record<string, unknown>) =>
    http
      .get<Record<string, unknown>>("/api/v1/admin/reports/summary/drilldown/", {
        params,
      })
      .then((r) => r.data),

  monitoring: () =>
    http
      .get<Record<string, unknown>>("/api/v1/admin/monitoring/")
      .then((r) => r.data),
};