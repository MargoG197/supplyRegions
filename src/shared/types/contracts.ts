// ============================================================
// CONTRACTS
// ============================================================

export interface Contract {
  id: number;
  organization: number;
  number: string;
  signed_date: string; // date
  valid_until: string | null; // date
  file: string | null; // uri
  is_current: boolean;
  created_at: string;
}

export type PatchedContract = Partial<
  Omit<Contract, 'id' | 'created_at'>
>;

export interface ContractsQuery {
  is_current?: boolean;
  ordering?: string;
  organization?: number;
  page?: number;
  search?: string;
}