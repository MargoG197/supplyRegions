// ============================================================
// WRITE-OFFS
// ============================================================

/** POST /pwa/writeoffs/ — создание (WriteOffCreate) */
export interface WriteOffCreateRequest {
  date: string; // date
  weight: string; // decimal
  reasons: number[];
  photo: string; // uri
}

/** Ответ создания (WriteOffCreate с id) */
export interface WriteOffCreateResponse extends WriteOffCreateRequest {
  id: number;
}

/** Элемент/деталь списания (WriteOffList) */
export interface WriteOffList {
  id: number;
  date: string;
  weight: string;
  reasons: number[];
  reasons_display: string[];
  photo: string;
  photo_url: string | null;
  submitted_at: string;
}

/** Патч списания (PatchedWriteOffList) */
export type PatchedWriteOffList = Partial<
  Omit<
    WriteOffList,
    'id' | 'reasons_display' | 'photo_url' | 'submitted_at'
  >
>;

export interface AdminWriteOffsQuery {
  curator?: number;
  date?: string; // date
  ordering?: string;
  page?: number;
  search?: string;
}

/** Admin-списание (AdminWriteOffList) */
export interface AdminWriteOffList {
  id: number;
  date: string;
  submitted_at: string;
  curator: number;
  curator_email: string;
  curator_fio: string;
  weight: string;
  reasons: number[];
  reasons_display: string[];
  photo: string;
}