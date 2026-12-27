// src/entities/useAdminApplications.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { adminApplicationsService } from '@/services/adminApplicationsService';
import { AdminApplicationsQuery, PatchedAdminApplicationDetail } from '@/shared/types/requests';


export const adminApplicationKeys = {
  all: ['admin-applications'] as const,
  list: (params?: AdminApplicationsQuery) =>
    [...adminApplicationKeys.all, 'list', params] as const,
  detail: (id: number) =>
    [...adminApplicationKeys.all, 'detail', id] as const,
  controlZones: () =>
    [...adminApplicationKeys.all, 'control-zones'] as const,
};

export const useAdminApplications = (params?: AdminApplicationsQuery) =>
  useQuery({
    queryKey: adminApplicationKeys.list(params),
    queryFn: () => adminApplicationsService.list(params),
  });

export const useAdminApplicationDetail = (id: number | undefined) =>
  useQuery({
    queryKey: adminApplicationKeys.detail(id!),
    queryFn: () => adminApplicationsService.detail(id!),
    enabled: !!id,
  });

export const useControlZones = () =>
  useQuery({
    queryKey: adminApplicationKeys.controlZones(),
    queryFn: () => adminApplicationsService.controlZones(),
  });

export const usePatchAdminApplication = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: number;
      data: PatchedAdminApplicationDetail;
    }) => adminApplicationsService.patch(id, data),
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: adminApplicationKeys.detail(id) });
      qc.invalidateQueries({ queryKey: adminApplicationKeys.all });
    },
  });
};

export const useRemindCurator = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => adminApplicationsService.remind(id),
    onSuccess: (_, id) => {
      qc.invalidateQueries({ queryKey: adminApplicationKeys.detail(id) });
    },
  });
};

export const useNotifyCurator = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => adminApplicationsService.notifyCurator(id),
    onSuccess: (_, id) => {
      qc.invalidateQueries({ queryKey: adminApplicationKeys.detail(id) });
      qc.invalidateQueries({ queryKey: adminApplicationKeys.all });
    },
  });
};