// ============================================================
// PWA RECONCILIATION
// ============================================================

export interface ReconciliationQuery {
  year?: number;
}

// Ответ не описан в схеме (200 без content) — уточни структуру у бэка.
export type ReconciliationResponse = Record<string, unknown>;