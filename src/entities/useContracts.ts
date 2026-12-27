// src/entities/useContracts.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type { Contract, ContractsQuery } from '@/shared/types/contracts';
import { contractsService } from '@/services/contractsService.ts';

export const contractKeys = {
  all: ['contracts'] as const,
  list: (params?: ContractsQuery) =>
    [...contractKeys.all, 'list', params] as const,
  detail: (id: number) => [...contractKeys.all, 'detail', id] as const,
};

export const useContracts = (params?: ContractsQuery) =>
  useQuery({
    queryKey: contractKeys.list(params),
    queryFn: () => contractsService.list(params),
  });

export const useContractDetail = (id: number | undefined) =>
  useQuery({
    queryKey: contractKeys.detail(id!),
    queryFn: () => contractsService.detail(id!),
    enabled: !!id,
  });

export const useCreateContract = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Contract) => contractsService.create(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: contractKeys.all }),
  });
};

export const useUpdateContract = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: Contract }) =>
      contractsService.update(id, data),
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: contractKeys.detail(id) });
      qc.invalidateQueries({ queryKey: contractKeys.all });
    },
  });
};

export const usePatchContract = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<Contract> }) =>
      contractsService.patch(id, data),
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: contractKeys.detail(id) });
      qc.invalidateQueries({ queryKey: contractKeys.all });
    },
  });
};

export const useDeleteContract = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => contractsService.destroy(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: contractKeys.all }),
  });
};