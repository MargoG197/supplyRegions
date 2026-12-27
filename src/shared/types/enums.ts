// ============================================================
// ENUMS (уточнённые)
// ============================================================

/** Status953Enum — статус пользователя */
export type UserStatus = 'invite_sent' | 'active' | 'vacation' | 'blocked';

/** Status618Enum — статус заявки */
export type ApplicationStatus =
  | 'new'
  | 'in_work'
  | 'no_answer'
  | 'no_show'
  | 'refused'
  | 'done'
  | 'closed_no_call';

/** Status9ddEnum — статус отчёта раздачи */
export type DistributionStatus = 'planned' | 'submitted';

/** PriorityEnum */
export type ApplicationPriority = 0 | 1 | 2;

/** PurposeEnum */
export type InfoLetterPurpose = 'water' | 'hot_meals';

/** ReportKindEnum */
export type ReportKind = 'vedomost' | 'info_letter';

/** BrandEnum */
export type StoreBrand = 'lenta' | 'vkusvill' | 'pochta' | 'other';

/** KindEnum — вид вложения */
export type AttachmentKind = 'act' | 'photo' | 'vedomost';

/** OrgTypeEnum */
export type OrgType = 'legal' | 'person' | 'government';

/** OrganizationMemberRoleEnum */
export type OrganizationMemberRole =
  | 'curator'
  | 'assistant'
  | 'accountant'
  | 'contact';

/** CuratorDetailRoleEnum */
export type CuratorRole = 'superadmin' | 'staff' | 'curator' | 'ngo_friendly';