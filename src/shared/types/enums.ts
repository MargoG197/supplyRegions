export type ApplicationStatus =
  | 'new'
  | 'in_work'
  | 'no_answer'
  | 'no_show'
  | 'refused'
  | 'done'
  | 'closed_no_call';

export type ApplicationPriority = 0 | 1 | 2;

export type UserRole = 'superadmin' | 'staff' | 'curator' | 'ngo_friendly';

export type UserStatus = 'invite_sent' | 'active' | 'vacation' | 'blocked';

export type StoreBrand = 'lenta' | 'vkusvill' | 'pochta' | 'other';

export type OrganizationType = 'legal' | 'person' | 'government';

export type MemberRole = 'curator' | 'assistant' | 'accountant' | 'contact';

export type DistributionStatus = 'planned' | 'submitted';

export type ReportKind = 'vedomost' | 'info_letter';

export type InfoLetterPurpose = 'water' | 'hot_meals';

export type AttachmentKind = 'act' | 'photo' | 'vedomost';