// src/entities/useStores.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { storesService } from '@/services/storesService';
import type {
  StoreCreateUpdate,
  StoresQuery,
} from '@/shared/types/stores';

export const storeKeys = {
  all: ['stores'] as const,
  list: (params?: StoresQuery) => [...storeKeys.all, 'list', params] as const,
  detail: (id: number) => [...storeKeys.all, 'detail', id] as const,
  qr: (id: number) => [...storeKeys.all, 'qr', id] as const,
};

export const useStores = (params?: StoresQuery) =>
  useQuery({
    queryKey: storeKeys.list(params),
    queryFn: () => storesService.list(params),
  });

export const useStoreDetail = (id: number | undefined) =>
  useQuery({
    queryKey: storeKeys.detail(id!),
    queryFn: () => storesService.detail(id!),
    enabled: !!id,
  });

export const useStoreQr = (id: number | undefined) =>
  useQuery({
    queryKey: storeKeys.qr(id!),
    queryFn: () => storesService.qr(id!),
    enabled: !!id,
  });

export const useCreateStore = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: StoreCreateUpdate) => storesService.create(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: storeKeys.all });
    },
  });
};

export const useUpdateStore = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: StoreCreateUpdate }) =>
      storesService.update(id, data),
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: storeKeys.detail(id) });
      qc.invalidateQueries({ queryKey: storeKeys.all });
    },
  });
};

export const usePatchStore = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<StoreCreateUpdate> }) =>
      storesService.patch(id, data),
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: storeKeys.detail(id) });
      qc.invalidateQueries({ queryKey: storeKeys.all });
    },
  });
};

export const useDeleteStore = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => storesService.destroy(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: storeKeys.all });
    },
  });
};