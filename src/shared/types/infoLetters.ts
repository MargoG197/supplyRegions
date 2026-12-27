// ============================================================
// REPORTS: INFO LETTERS
// ============================================================

import { InfoLetterPurpose } from "./enums";

export interface AdminInfoLetterList {
  id: number;
  distribution: number;
  distribution_date: string; // date
  curator_email: string;
  curator_fio: string;
  city: string;
  weight_kg: string; // decimal
  sets_count: number;
  purpose: InfoLetterPurpose;
  purpose_display: string;
  partner_name: string;
  file: string; // uri
}

export interface AdminInfoLettersQuery {
  distribution__curator?: number;
  ordering?: string;
  page?: number;
  purpose?: InfoLetterPurpose;
  search?: string;
}