// src/entities/useInfoLetters.ts
import { useQuery } from '@tanstack/react-query';
import { infoLettersService } from '@/services/infoLettersService';
import type {
  AdminInfoLettersQuery,
} from '@/shared/types/infoLetters';

export const infoLetterKeys = {
  all: ['info-letters'] as const,
  list: (params?: AdminInfoLettersQuery) =>
    [...infoLetterKeys.all, 'list', params] as const,
  detail: (id: number) => [...infoLetterKeys.all, 'detail', id] as const,
};

export const useInfoLetters = (params?: AdminInfoLettersQuery) =>
  useQuery({
    queryKey: infoLetterKeys.list(params),
    queryFn: () => infoLettersService.list(params),
  });

export const useInfoLetterDetail = (id: number | undefined) =>
  useQuery({
    queryKey: infoLetterKeys.detail(id!),
    queryFn: () => infoLettersService.detail(id!),
    enabled: !!id,
  });