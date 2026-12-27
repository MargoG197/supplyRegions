// src/entities/useWithdrawals.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { withdrawalsService } from '@/services/withdrawalsService';
import type {
  AdminWithdrawalsQuery,
  PatchedWithdrawalDetail,
  WithdrawalCreateRequest,
} from '@/shared/types/withdrawals';
import type { WithdrawalAttachmentPayload } from '@/shared/types/attachments';

export const withdrawalKeys = {
  all: ['withdrawals'] as const,
  list: (params?: { ordering?: string; page?: number; search?: string }) =>
    [...withdrawalKeys.all, 'list', params] as const,
  detail: (id: number | string) =>
    [...withdrawalKeys.all, 'detail', id] as const,
  adminList: (params?: AdminWithdrawalsQuery) =>
    [...withdrawalKeys.all, 'admin-list', params] as const,
  adminDetail: (id: number) =>
    [...withdrawalKeys.all, 'admin-detail', id] as const,
  adminVerifications: (id: number) =>
    [...withdrawalKeys.all, 'admin-verifications', id] as const,
};

// PWA
export const useWithdrawals = (params?: {
  ordering?: string;
  page?: number;
  search?: string;
}) =>
  useQuery({
    queryKey: withdrawalKeys.list(params),
    queryFn: () => withdrawalsService.list(params),
  });

export const useWithdrawalDetail = (id: number | string | undefined) =>
  useQuery({
    queryKey: withdrawalKeys.detail(id!),
    queryFn: () => withdrawalsService.detail(id!),
    enabled: !!id,
  });

export const useCreateWithdrawal = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: WithdrawalCreateRequest) =>
      withdrawalsService.create(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: withdrawalKeys.all }),
  });
};

export const usePatchWithdrawal = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: number | string;
      data: PatchedWithdrawalDetail;
    }) => withdrawalsService.patch(id, data),
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: withdrawalKeys.detail(id) });
      qc.invalidateQueries({ queryKey: withdrawalKeys.all });
    },
  });
};

export const useDeleteWithdrawal = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number | string) => withdrawalsService.destroy(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: withdrawalKeys.all }),
  });
};

export const useWithdrawalAttachment = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: number | string;
      data: WithdrawalAttachmentPayload;
    }) => withdrawalsService.attachment(id, data),
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: withdrawalKeys.detail(id) });
    },
  });
};

export const useSubmitWithdrawal = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number | string) => withdrawalsService.submit(id),
    onSuccess: (_, id) => {
      qc.invalidateQueries({ queryKey: withdrawalKeys.detail(id) });
      qc.invalidateQueries({ queryKey: withdrawalKeys.all });
    },
  });
};

// Admin
export const useAdminWithdrawals = (params?: AdminWithdrawalsQuery) =>
  useQuery({
    queryKey: withdrawalKeys.adminList(params),
    queryFn: () => withdrawalsService.adminList(params),
  });

export const useAdminWithdrawalDetail = (id: number | undefined) =>
  useQuery({
    queryKey: withdrawalKeys.adminDetail(id!),
    queryFn: () => withdrawalsService.adminDetail(id!),
    enabled: !!id,
  });

export const useAdminWithdrawalVerifications = (id: number | undefined) =>
  useQuery({
    queryKey: withdrawalKeys.adminVerifications(id!),
    queryFn: () => withdrawalsService.adminVerifications(id!),
    enabled: !!id,
  });

export const useAdminVerifyWithdrawal = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: number;
      data?: Record<string, unknown>;
    }) => withdrawalsService.adminVerify(id, data),
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: withdrawalKeys.adminDetail(id) });
      qc.invalidateQueries({ queryKey: withdrawalKeys.adminList() });
    },
  });
};

export const useAdminZeroWithdrawal = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: number;
      data?: Record<string, unknown>;
    }) => withdrawalsService.adminZero(id, data),
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: withdrawalKeys.adminDetail(id) });
      qc.invalidateQueries({ queryKey: withdrawalKeys.adminList() });
    },
  });
};

export const useAdminManualWithdrawal = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Record<string, unknown>) =>
      withdrawalsService.adminManual(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: withdrawalKeys.adminList() });
    },
  });
};