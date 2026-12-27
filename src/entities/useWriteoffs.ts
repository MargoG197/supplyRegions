// src/entities/useWriteoffs.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { writeoffsService } from '@/services/writeoffsService';
import type {
  AdminWriteOffsQuery,
  PatchedWriteOffList,
  WriteOffCreateRequest,
} from '@/shared/types/writeOffs';

export const writeOffKeys = {
  all: ['writeoffs'] as const,
  list: (params?: { ordering?: string; page?: number; search?: string }) =>
    [...writeOffKeys.all, 'list', params] as const,
  detail: (id: number | string) =>
    [...writeOffKeys.all, 'detail', id] as const,
  adminList: (params?: AdminWriteOffsQuery) =>
    [...writeOffKeys.all, 'admin-list', params] as const,
  adminDetail: (id: number) =>
    [...writeOffKeys.all, 'admin-detail', id] as const,
  adminVerifications: (id: number) =>
    [...writeOffKeys.all, 'admin-verifications', id] as const,
};

// PWA
export const useWriteoffs = (params?: {
  ordering?: string;
  page?: number;
  search?: string;
}) =>
  useQuery({
    queryKey: writeOffKeys.list(params),
    queryFn: () => writeoffsService.list(params),
  });

export const useWriteoffDetail = (id: number | string | undefined) =>
  useQuery({
    queryKey: writeOffKeys.detail(id!),
    queryFn: () => writeoffsService.detail(id!),
    enabled: !!id,
  });

export const useCreateWriteoff = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: WriteOffCreateRequest) =>
      writeoffsService.create(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: writeOffKeys.all }),
  });
};

export const usePatchWriteoff = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: number | string;
      data: PatchedWriteOffList;
    }) => writeoffsService.patch(id, data),
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: writeOffKeys.detail(id) });
      qc.invalidateQueries({ queryKey: writeOffKeys.all });
    },
  });
};

export const useDeleteWriteoff = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number | string) => writeoffsService.destroy(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: writeOffKeys.all }),
  });
};

// Admin
export const useAdminWriteoffs = (params?: AdminWriteOffsQuery) =>
  useQuery({
    queryKey: writeOffKeys.adminList(params),
    queryFn: () => writeoffsService.adminList(params),
  });

export const useAdminWriteoffDetail = (id: number | undefined) =>
  useQuery({
    queryKey: writeOffKeys.adminDetail(id!),
    queryFn: () => writeoffsService.adminDetail(id!),
    enabled: !!id,
  });

export const useAdminWriteoffVerifications = (id: number | undefined) =>
  useQuery({
    queryKey: writeOffKeys.adminVerifications(id!),
    queryFn: () => writeoffsService.adminVerifications(id!),
    enabled: !!id,
  });

export const useAdminVerifyWriteoff = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: number;
      data?: Record<string, unknown>;
    }) => writeoffsService.adminVerify(id, data),
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: writeOffKeys.adminDetail(id) });
      qc.invalidateQueries({ queryKey: writeOffKeys.adminList() });
    },
  });
};

export const useAdminZeroWriteoff = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: number;
      data?: Record<string, unknown>;
    }) => writeoffsService.adminZero(id, data),
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: writeOffKeys.adminDetail(id) });
      qc.invalidateQueries({ queryKey: writeOffKeys.adminList() });
    },
  });
};

export const useAdminManualWriteoff = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Record<string, unknown>) =>
      writeoffsService.adminManual(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: writeOffKeys.adminList() });
    },
  });
};