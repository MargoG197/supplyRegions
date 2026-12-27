// src/services/applicationsService.ts
import { http } from "@/shared/api/http";
import { Paginated } from "@/shared/types/api";
import type {
  ApplicationsListParams,
  CommentRequest,
  PhotoConsentRequest,
  PwaApplicationDetail,
  PwaApplicationList,
  RefuseRequest,
} from "@/shared/types/requests";

export const applicationsService = {
  list: (params?: ApplicationsListParams) =>
    http
      .get<Paginated<PwaApplicationList>>("/api/v1/pwa/applications/", { params })
      .then((r) => r.data),

  detail: (id: number | string) =>
    http
      .get<PwaApplicationDetail>(`/api/v1/pwa/applications/${id}/`)
      .then((r) => r.data),

  take: (id: number | string) =>
    http
      .post<PwaApplicationDetail>(`/api/v1/pwa/applications/${id}/take/`)
      .then((r) => r.data),

  refuse: (id: number | string, data: RefuseRequest) =>
    http
      .post<PwaApplicationDetail>(`/api/v1/pwa/applications/${id}/refuse/`, data)
      .then((r) => r.data),

  noShow: (id: number | string) =>
    http
      .post<PwaApplicationDetail>(`/api/v1/pwa/applications/${id}/no-show/`)
      .then((r) => r.data),

  noCall: (id: number | string, formData: FormData) =>
    http
      .post<PwaApplicationDetail>(`/api/v1/pwa/applications/${id}/no-call/`, formData)
      .then((r) => r.data),

  addComment: (id: number | string, data: CommentRequest) =>
    http
      .post<PwaApplicationDetail>(`/api/v1/pwa/applications/${id}/comments/`, data)
      .then((r) => r.data),

  photoConsent: (beneficiaryId: number | string, data: PhotoConsentRequest) =>
    http
      .post<void>(`/api/v1/pwa/beneficiaries/${beneficiaryId}/photo-consent/`, data)
      .then((r) => r.data),
};