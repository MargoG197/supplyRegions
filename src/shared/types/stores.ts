// ============================================================
// STORES
// ============================================================

import { StoreBrand } from "./enums";

/** Элемент списка магазинов (StoreList) */
export interface StoreList {
  id: number;
  brand: StoreBrand;
  store_number: string;
  city: string;
  address: string;
  division: string;
  format: string;
  has_box: boolean;
  curator: number | null;
  curator_email: string;
  is_number_duplicate: boolean;
  created_at: string;
}

/** Детальная карточка магазина (StoreDetail) */
export interface StoreDetail {
  id: number;
  brand: StoreBrand;
  city: string;
  city_id: number;
  address: string;
  store_number: string;
  division: string;
  format: string;
  has_box: boolean;
  curator: number | null;
  curator_email: string;
  is_number_duplicate: boolean;
  active_qr: Record<string, unknown> | null;
  created_at: string;
  updated_at: string;
}

/** Create/Update магазина (StoreCreateUpdate) */
export interface StoreCreateUpdate {
  id: number; // readOnly в ответе
  brand: StoreBrand;
  city: number;
  address: string;
  store_number: string;
  division: string;
  format: string;
  has_box: boolean;
  curator: number | null;
}

/** Патч магазина (PatchedStoreCreateUpdate) */
export type PatchedStoreCreateUpdate = Partial<
  Omit<StoreCreateUpdate, 'id'>
>;

export interface StoresQuery {
  brand?: StoreBrand;
  city?: number;
  curator?: number;
  has_box?: boolean;
  ordering?: string;
  page?: number;
  search?: string;
}