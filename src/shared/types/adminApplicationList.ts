import type { ApplicationStatus, ApplicationPriority } from './enums';

export interface AdminApplicationList {
  id: number; 
  number: number | null; // int64, nullable
  fio: string; 
  city: string; 
  category: string; 
  family_size: number; 
  status?: ApplicationStatus;
  status_display: string; 
  priority?: ApplicationPriority;
  priority_display: string; 
  curator?: number | null; // null = пул Жени
  curator_email: string; 
  days_since_created: number; 
  is_critical: boolean; 
  is_not_in_work: boolean; 
  handed_date?: string | null; // $date, nullable
  handed_without_report: boolean; 
  site_created_at?: string | null; // $date-time, nullable
  created_at: string; // $date-time
}