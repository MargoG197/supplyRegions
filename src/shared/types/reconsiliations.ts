// ============================================================
// PWA RECONCILIATION
// ============================================================

export interface ReconciliationQuery {
  year?: number;
}

// Ответ не описан в схеме (200 без content) — уточни структуру у бэка.
export interface ReconciliationResponse {
  year: number;
  total_withdrawn: string;
  total_written_off: string;
  total_distributed: string;
  balance: string;
  has_disbalance: boolean;
  disbalance_threshold_kg: string;
}