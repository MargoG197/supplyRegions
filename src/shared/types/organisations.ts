// ============================================================
// ORG CATEGORIES
// ============================================================

import { OrganizationMemberRole, OrgType } from "./enums";

export interface OrgCategory {
  id: number;
  organization: number;
  category: number;
  category_code: string;
  count: number;
}

export type PatchedOrgCategory = Partial<
  Omit<OrgCategory, 'id' | 'category_code'>
>;

export interface OrgCategoriesQuery {
  category?: number;
  ordering?: string;
  organization?: number;
  page?: number;
  search?: string;
}

// ============================================================
// ORGANIZATION MEMBERS
// ============================================================

export interface OrganizationMember {
  id: number;
  organization: number;
  fio: string;
  role: OrganizationMemberRole;
  role_display: string;
  email: string | null;
  phone: string;
  messenger_link: string;
  personal_email: string | null;
  ip_phone: string;
  is_curator: boolean;
  user: number | null;
  user_email: string;
  created_at: string;
  updated_at: string;
}

export type PatchedOrganizationMember = Partial<
  Omit<
    OrganizationMember,
    'id' | 'role_display' | 'user' | 'user_email' | 'created_at' | 'updated_at'
  >
>;

export interface MembersQuery {
  is_curator?: boolean;
  ordering?: string;
  organization?: number;
  page?: number;
  role?: OrganizationMemberRole;
  search?: string;
}

// ============================================================
// ORGANIZATIONS
// ============================================================

export interface CityBrief {
  id: number;
  name: string;
}

export interface OrganizationList {
  id: number;
  org_type: OrgType;
  name_full: string;
  name_short: string;
  display_name: string;
  inn: string;
  ogrn: string;
  cities: CityBrief[];
  is_blocked: boolean;
  is_friendly_ngo: boolean;
  has_hot_meals: boolean;
  created_at: string;
}

export interface OrganizationDetail {
  id: number;
  org_type: OrgType;
  name_full: string;
  name_short: string;
  display_name: string;
  inn: string;
  ogrn: string;
  postal_address: string;
  postal_index: string;
  phone_org: string;
  email_org: string | null;
  head_fio: string;
  head_phone: string;
  head_email: string | null;
  bank_name: string;
  bik: string;
  account: string;
  corr_account: string;
  cities: number[];
  cities_display: CityBrief[];
  warehouse_address: string;
  max_acceptance_kg: string | null;
  max_acceptance_people: number | null;
  has_hot_meals: boolean;
  is_friendly_ngo: boolean;
  is_blocked: boolean;
  has_current_contract: boolean;
  members_count: number;
  created_at: string;
  updated_at: string;
}

export type PatchedOrganizationDetail = Partial<
  Omit<
    OrganizationDetail,
    | 'id'
    | 'display_name'
    | 'cities_display'
    | 'has_current_contract'
    | 'members_count'
    | 'created_at'
    | 'updated_at'
  >
>;

export interface OrganizationsQuery {
  has_hot_meals?: boolean;
  is_blocked?: boolean;
  is_friendly_ngo?: boolean;
  ordering?: string;
  org_type?: OrgType;
  page?: number;
  search?: string;
}