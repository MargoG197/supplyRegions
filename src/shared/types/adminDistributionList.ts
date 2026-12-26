import type { DistributionStatus, ReportKind } from './enums';

export interface AdminDistributionList {
  id: number;
  distribution_date: string; // $date, YYYY-MM-DD
  submitted_at: string | null; // $date-time, nullable
  curator: number;
  curator_email: string; 
  curator_fio: string; 
  city: string; 
  total_weight: string; // $decimal, pattern ^-?\d{0,6}(?:\.\d{0,2})?$
  sets_count: number; // >= 0
  status?: DistributionStatus;
  status_display: string; 
  report_kind: ReportKind;
  report_kind_display: string; 
  photos_count: number; 
  documents_count: number; 
}