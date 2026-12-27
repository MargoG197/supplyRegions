// src/entities/useReconciliation.ts
import { useQuery } from '@tanstack/react-query';
import { reconciliationService } from '@/services/reconciliationService';

export const reconciliationKeys = {
  all: ['reconciliation'] as const,
  byYear: (year?: number) =>
    [...reconciliationKeys.all, 'year', year] as const,
};

export const useReconciliation = (year?: number) =>
  useQuery({
    queryKey: reconciliationKeys.byYear(year),
    queryFn: () => reconciliationService.get(year),
  });