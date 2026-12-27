// src/entities/useOrganizations.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { organizationsService } from '@/services/organizationsService';
import { OrganizationDetail, OrganizationsQuery } from '@/shared/types/organisations';


export const organizationKeys = {
  all: ['organizations'] as const,
  list: (params?: OrganizationsQuery) =>
    [...organizationKeys.all, 'list', params] as const,
  detail: (id: number) => [...organizationKeys.all, 'detail', id] as const,
};

export const useOrganizations = (params?: OrganizationsQuery) =>
  useQuery({
    queryKey: organizationKeys.list(params),
    queryFn: () => organizationsService.list(params),
  });

export const useOrganizationDetail = (id: number | undefined) =>
  useQuery({
    queryKey: organizationKeys.detail(id!),
    queryFn: () => organizationsService.detail(id!),
    enabled: !!id,
  });

export const useCreateOrganization = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: OrganizationDetail) => organizationsService.create(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: organizationKeys.all }),
  });
};

export const useUpdateOrganization = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: OrganizationDetail }) =>
      organizationsService.update(id, data),
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: organizationKeys.detail(id) });
      qc.invalidateQueries({ queryKey: organizationKeys.all });
    },
  });
};

export const usePatchOrganization = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: number;
      data: Partial<OrganizationDetail>;
    }) => organizationsService.patch(id, data),
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: organizationKeys.detail(id) });
      qc.invalidateQueries({ queryKey: organizationKeys.all });
    },
  });
};

export const useDeleteOrganization = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => organizationsService.destroy(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: organizationKeys.all }),
  });
};

export const useBlockOrganization = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => organizationsService.block(id),
    onSuccess: (_, id) => {
      qc.invalidateQueries({ queryKey: organizationKeys.detail(id) });
      qc.invalidateQueries({ queryKey: organizationKeys.all });
    },
  });
};

export const useUnblockOrganization = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => organizationsService.unblock(id),
    onSuccess: (_, id) => {
      qc.invalidateQueries({ queryKey: organizationKeys.detail(id) });
      qc.invalidateQueries({ queryKey: organizationKeys.all });
    },
  });
};

export const useOrganizationSurvey = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data?: OrganizationDetail }) =>
      organizationsService.survey(id, data),
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: organizationKeys.detail(id) });
    },
  });
};

export const useCreateOrganizationUser = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ orgId, memberId }: { orgId: number; memberId: number }) =>
      organizationsService.createUser(orgId, memberId),
    onSuccess: (_, { orgId }) => {
      qc.invalidateQueries({ queryKey: organizationKeys.detail(orgId) });
    },
  });
};