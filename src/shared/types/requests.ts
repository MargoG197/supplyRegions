// ============================================================
// APPLICATIONS
// ============================================================

import { ApplicationPriority, ApplicationStatus } from "./enums";

/** Краткая карточка благополучателя (BeneficiaryBrief) */
export interface BeneficiaryBrief {
  id: number;
  fio: string;
  phone: string;
  email: string | null;
  city: string;
  district: string;
  address: string;
  family_size: number | null;
  category: number;
  public_photo_consent: boolean;
}

/** Комментарий к заявке (ApplicationComment) */
export interface ApplicationComment {
  id: number;
  application: number;
  author: number;
  author_email: string;
  text: string;
  created_at: string;
}

/** Попытка недозвона (NoCallAttempt) */
export interface NoCallAttempt {
  id: number;
  attempted_at: string;
  screenshot: string; // uri
  written_contact_date: string | null;
  created_by: number;
  created_at: string;
}

/** Элемент списка PWA-заявок (ApplicationList) — уже есть у тебя */
export interface PwaApplicationList {
  id: number;
  number: number | null;
  fio: string;
  city: string;
  category: string;
  status: ApplicationStatus;
  status_display: string;
  priority: ApplicationPriority;
  days_since_created: number;
  is_critical: boolean;
  is_not_in_work: boolean;
  site_created_at: string | null;
  created_at: string;
}

/** Детальная PWA-заявка (ApplicationDetail) */
export interface PwaApplicationDetail {
  id: number;
  number: number | null;
  status: ApplicationStatus;
  status_display: string;
  priority: ApplicationPriority;
  priority_display: string;
  curator: number | null;
  beneficiary: BeneficiaryBrief;
  beneficiary_history: Record<string, unknown>;
  comments: ApplicationComment[];
  no_call_attempts: NoCallAttempt[];
  events: string;
  site_id: string | null;
  site_number: number | null;
  site_created_at: string | null;
  refusal_reason: string;
  handed_date: string | null;
  created_at: string;
  updated_at: string;
}

/** Элемент admin-списка заявок (AdminApplicationList) */
export interface AdminApplicationList {
  id: number;
  number: number | null;
  fio: string;
  city: string;
  category: string;
  family_size: number;
  status: ApplicationStatus;
  status_display: string;
  priority: ApplicationPriority;
  priority_display: string;
  curator: number | null;
  curator_email: string;
  days_since_created: number;
  is_critical: boolean;
  is_not_in_work: boolean;
  handed_date: string | null;
  handed_without_report: boolean;
  site_created_at: string | null;
  created_at: string;
}

/** Детальная admin-заявка (AdminApplicationDetail) */
export interface AdminApplicationDetail extends PwaApplicationDetail {
  raw_payload: unknown | null;
}

/** Патч admin-заявки (PatchedAdminApplicationDetail) — все поля опциональны */
export type PatchedAdminApplicationDetail = Partial<
  Omit<
    AdminApplicationDetail,
    | "id"
    | "beneficiary"
    | "beneficiary_history"
    | "comments"
    | "no_call_attempts"
    | "events"
    | "created_at"
    | "updated_at"
    | "status_display"
    | "priority_display"
  >
>;

/** Query-параметры списка admin-заявок */
export interface AdminApplicationsQuery {
  curator?: number;
  ordering?: string;
  page?: number;
  priority?: ApplicationPriority;
  search?: string;
  status?: ApplicationStatus;
}

export interface ApplicationsListParams {
  status?: ApplicationStatus;
  ordering?: string;
  page?: number;
  search?: string;
}

export interface CommentRequest {
  text: string;
}

export interface RefuseRequest {
  refusal_reason: string;
}

export interface PhotoConsentRequest {
  public_photo_consent: boolean;
}

export interface RefuseRequest {
  reason: string;
}

export interface PhotoConsentRequest {
  consent: boolean;
}

export interface NoCallResponse {
  attempt_id: number;
  auto_closed: boolean;
  status: ApplicationStatus;
}

export interface ApplicationsListParams {
  status?: ApplicationStatus;
  ordering?: string;
  page?: number;
  search?: string;
}
