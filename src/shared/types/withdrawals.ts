// ============================================================
// WITHDRAWALS
// ============================================================

import { AttachmentKind } from "./enums";

/** Вложение выемки (WithdrawalAttachment) */
export interface WithdrawalAttachment {
  id: number;
  kind: AttachmentKind;
  file: string; // uri
  file_url: string | null;
}

/** POST /pwa/withdrawals/ — создание (WithdrawalCreate) */
export interface WithdrawalCreateRequest {
  store?: number | null;
  withdrawal_date: string; // date
  gross_weight: string; // decimal
  net_weight: string; // decimal
}

/** Ответ создания (WithdrawalCreate — без id в схеме, но фактически вернётся с id) */
export interface WithdrawalCreateResponse extends WithdrawalCreateRequest {
  id: number;
}

/** Детальная выемка (WithdrawalDetail) */
export interface WithdrawalDetail {
  id: number;
  store: number;
  store_number: string;
  store_brand: string;
  city: string;
  withdrawal_date: string;
  submitted_at: string;
  gross_weight: string;
  net_weight: string;
  attachments: WithdrawalAttachment[];
}

/** Патч выемки (PatchedWithdrawalDetail) */
export type PatchedWithdrawalDetail = Partial<
  Omit<
    WithdrawalDetail,
    'id' | 'store_number' | 'store_brand' | 'city' | 'submitted_at' | 'attachments'
  >
>;

/** Элемент списка выемок (WithdrawalList) */
export interface WithdrawalList {
  id: number;
  store: number;
  store_number: string;
  store_brand: string;
  city: string;
  withdrawal_date: string;
  submitted_at: string;
  gross_weight: string;
  net_weight: string;
  attachments_count: number;
}

/** Admin-выемка (AdminWithdrawalList) */
export interface AdminWithdrawalList {
  id: number;
  withdrawal_date: string;
  submitted_at: string;
  curator: number;
  curator_email: string;
  curator_fio: string;
  store: number;
  store_number: string;
  store_brand: string;
  city: string;
  gross_weight: string;
  net_weight: string;
  photos_count: number;
  documents_count: number;
}

export interface AdminWithdrawalsQuery {
  curator?: number;
  ordering?: string;
  page?: number;
  search?: string;
  store?: number;
  withdrawal_date?: string;
}