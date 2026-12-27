// ============================================================
// ORG CATEGORIES
// ============================================================

import { http } from "@/shared/api/http";
import { Paginated } from "@/shared/types/api";
import { OrgCategoriesQuery, OrgCategory } from "@/shared/types/organisations";

export const orgCategoriesService = {
  list: (params?: OrgCategoriesQuery) =>
    http
      .get<Paginated<OrgCategory>>("/api/v1/admin/org-categories/", { params })
      .then((r) => r.data),

  detail: (id: number) =>
    http.get<OrgCategory>(`/api/v1/admin/org-categories/${id}/`).then((r) => r.data),

  create: (data: OrgCategory) =>
    http.post<OrgCategory>("/api/v1/admin/org-categories/", data).then((r) => r.data),

  update: (id: number, data: OrgCategory) =>
    http
      .put<OrgCategory>(`/api/v1/admin/org-categories/${id}/`, data)
      .then((r) => r.data),

  patch: (id: number, data: Partial<OrgCategory>) =>
    http
      .patch<OrgCategory>(`/api/v1/admin/org-categories/${id}/`, data)
      .then((r) => r.data),

  destroy: (id: number) =>
    http.delete<void>(`/api/v1/admin/org-categories/${id}/`).then((r) => r.data),
};
