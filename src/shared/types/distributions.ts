// ============================================================
// DISTRIBUTIONS
// ============================================================

import { DistributionStatus, ReportKind } from "./enums";

/** POST /pwa/distributions/ — создание (DistributionCreate) */
export interface DistributionCreateRequest {
  city: number;
  distribution_date: string; // date
  total_weight: string; // decimal
  sets_count: number;
  mobilized_count?: number | null;
  refugees_count?: number | null;
  report_kind: ReportKind;
}

/** Ответ создания (DistributionCreate с id) */
export interface DistributionCreateResponse extends DistributionCreateRequest {
  id: number;
}

/** Детальная раздача (DistributionDetail) */
export interface DistributionDetail {
  id: number;
  city: string;
  distribution_date: string;
  total_weight: string;
  sets_count: number;
  mobilized_count: number | null;
  refugees_count: number | null;
  status: DistributionStatus;
  status_display: string;
  report_kind: ReportKind;
  report_kind_display: string;
  submitted_at: string | null;
  applications: string;
  attachments: string;
  info_letter: Record<string, unknown> | null;
}

/** Патч раздачи (PatchedDistributionDetail) */
export type PatchedDistributionDetail = Partial<
  Omit<
    DistributionDetail,
    | 'id'
    | 'city'
    | 'status_display'
    | 'report_kind_display'
    | 'submitted_at'
    | 'applications'
    | 'attachments'
    | 'info_letter'
  >
>;

/** Элемент списка раздач (DistributionList) */
export interface DistributionList {
  id: number;
  city: string;
  distribution_date: string;
  total_weight: string;
  sets_count: number;
  mobilized_count: number | null;
  refugees_count: number | null;
  status: DistributionStatus;
  status_display: string;
  report_kind: ReportKind;
  report_kind_display: string;
  submitted_at: string | null;
  applications_count: number;
  attachments_count: number;
}

/** Admin-раздача (AdminDistributionList) */
export interface AdminDistributionList {
  id: number;
  distribution_date: string;
  submitted_at: string | null;
  curator: number;
  curator_email: string;
  curator_fio: string;
  city: string;
  total_weight: string;
  sets_count: number;
  status: DistributionStatus;
  status_display: string;
  report_kind: ReportKind;
  report_kind_display: string;
  photos_count: number;
  documents_count: number;
}

export interface AdminDistributionsQuery {
  city?: number;
  curator?: number;
  distribution_date?: string; // date
  ordering?: string;
  page?: number;
  report_kind?: ReportKind;
  search?: string;
  status?: DistributionStatus;
}

