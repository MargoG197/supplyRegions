// ============================================================
// CURATORS
// ============================================================

import { CuratorRole, UserStatus } from "./enums";

/** Элемент списка кураторов (CuratorList) */
export interface CuratorList {
  id: number;
  email: string;
  full_name: string;
  phone: string;
  messenger: string;
  status: UserStatus;
  status_display: string;
  is_archived: boolean;
  organization: string | null;
  cities: string[];
  date_joined: string;
  last_login: string | null;
}

/** Детальная карточка куратора (CuratorDetail) */
export interface CuratorDetail extends CuratorList {
  role: CuratorRole;
  role_display: string;
  is_active: boolean;
  unavailable_from: string | null; // date
  unavailable_to: string | null; // date
  invited_at: string | null;
  blocked_at: string | null;
  archived_at: string | null;
  organization_id: number | null;
  applications_stats: Record<string, unknown>;
  qr_count: number;
  stores_count: number;
}

export interface CuratorsQuery {
  city?: number;
  is_archived?: boolean;
  ordering?: string;
  page?: number;
  search?: string;
  status?: string;
}

/** Тело POST /admin/curators/copy-emails/ */
export interface CopyEmailsRequest {
  ids: number[];
}

/** Ответ copy-emails */
export interface CopyEmailsResponse {
  emails: string;
}

/** Query экспорта кураторов */
export interface CuratorsExportQuery {
  columns?: string; // e.g. 'email,full_name,city,status'
}