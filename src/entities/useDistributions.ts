// src/entities/useDistributions.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { distributionsService } from '@/services/distributionsService';
import type {
  AdminDistributionsQuery,
  DistributionCreateRequest,
  PatchedDistributionDetail,
} from '@/shared/types/distributions';
import type {
  AddApplicationsToDistributionPayload,
  DistributionAttachmentPayload,
  DistributionInfoLetterPayload,
} from '@/shared/types/attachments';

export const distributionKeys = {
  all: ['distributions'] as const,
  list: (params?: { ordering?: string; page?: number; search?: string }) =>
    [...distributionKeys.all, 'list', params] as const,
  detail: (id: number | string) =>
    [...distributionKeys.all, 'detail', id] as const,
  adminList: (params?: AdminDistributionsQuery) =>
    [...distributionKeys.all, 'admin-list', params] as const,
  adminDetail: (id: number) =>
    [...distributionKeys.all, 'admin-detail', id] as const,
  adminVerifications: (id: number) =>
    [...distributionKeys.all, 'admin-verifications', id] as const,
};

// PWA
export const useDistributions = (params?: {
  ordering?: string;
  page?: number;
  search?: string;
}) =>
  useQuery({
    queryKey: distributionKeys.list(params),
    queryFn: () => distributionsService.list(params),
  });

export const useDistributionDetail = (id: number | string | undefined) =>
  useQuery({
    queryKey: distributionKeys.detail(id!),
    queryFn: () => distributionsService.detail(id!),
    enabled: !!id,
  });

export const useCreateDistribution = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: DistributionCreateRequest) =>
      distributionsService.create(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: distributionKeys.all }),
  });
};

export const usePatchDistribution = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: number | string;
      data: PatchedDistributionDetail;
    }) => distributionsService.patch(id, data),
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: distributionKeys.detail(id) });
      qc.invalidateQueries({ queryKey: distributionKeys.all });
    },
  });
};

export const useDeleteDistribution = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number | string) => distributionsService.destroy(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: distributionKeys.all }),
  });
};

export const useMarkDistributionApplication = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: number | string;
      data: AddApplicationsToDistributionPayload;
    }) => distributionsService.markApplication(id, data),
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: distributionKeys.detail(id) });
      qc.invalidateQueries({ queryKey: distributionKeys.all });
    },
  });
};

export const useDistributionAttachment = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: number | string;
      data: DistributionAttachmentPayload;
    }) => distributionsService.attachment(id, data),
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: distributionKeys.detail(id) });
    },
  });
};

export const useDistributionInfoLetter = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: number | string;
      data: DistributionInfoLetterPayload;
    }) => distributionsService.infoLetter(id, data),
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: distributionKeys.detail(id) });
    },
  });
};

export const useSubmitDistribution = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number | string) => distributionsService.submit(id),
    onSuccess: (_, id) => {
      qc.invalidateQueries({ queryKey: distributionKeys.detail(id) });
      qc.invalidateQueries({ queryKey: distributionKeys.all });
    },
  });
};

// Admin
export const useAdminDistributions = (params?: AdminDistributionsQuery) =>
  useQuery({
    queryKey: distributionKeys.adminList(params),
    queryFn: () => distributionsService.adminList(params),
  });

export const useAdminDistributionDetail = (id: number | undefined) =>
  useQuery({
    queryKey: distributionKeys.adminDetail(id!),
    queryFn: () => distributionsService.adminDetail(id!),
    enabled: !!id,
  });

export const useAdminDistributionVerifications = (id: number | undefined) =>
  useQuery({
    queryKey: distributionKeys.adminVerifications(id!),
    queryFn: () => distributionsService.adminVerifications(id!),
    enabled: !!id,
  });

export const useAdminVerifyDistribution = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: number;
      data?: Record<string, unknown>;
    }) => distributionsService.adminVerify(id, data),
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: distributionKeys.adminDetail(id) });
      qc.invalidateQueries({ queryKey: distributionKeys.adminList() });
    },
  });
};

export const useAdminZeroDistribution = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: number;
      data?: Record<string, unknown>;
    }) => distributionsService.adminZero(id, data),
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: distributionKeys.adminDetail(id) });
      qc.invalidateQueries({ queryKey: distributionKeys.adminList() });
    },
  });
};

export const useAdminManualDistribution = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Record<string, unknown>) =>
      distributionsService.adminManual(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: distributionKeys.adminList() });
    },
  });
};