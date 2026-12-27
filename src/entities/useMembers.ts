// src/entities/useMembers.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { membersService } from '@/services/organizationMembers';
import type {
  MembersQuery,
  OrganizationMember,
} from '@/shared/types/organisations';

export const memberKeys = {
  all: ['members'] as const,
  list: (params?: MembersQuery) => [...memberKeys.all, 'list', params] as const,
  detail: (id: number) => [...memberKeys.all, 'detail', id] as const,
};

export const useMembers = (params?: MembersQuery) =>
  useQuery({
    queryKey: memberKeys.list(params),
    queryFn: () => membersService.list(params),
  });

export const useMemberDetail = (id: number | undefined) =>
  useQuery({
    queryKey: memberKeys.detail(id!),
    queryFn: () => membersService.detail(id!),
    enabled: !!id,
  });

export const useCreateMember = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: OrganizationMember) => membersService.create(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: memberKeys.all }),
  });
};

export const useUpdateMember = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: OrganizationMember }) =>
      membersService.update(id, data),
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: memberKeys.detail(id) });
      qc.invalidateQueries({ queryKey: memberKeys.all });
    },
  });
};

export const usePatchMember = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: number;
      data: Partial<OrganizationMember>;
    }) => membersService.patch(id, data),
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: memberKeys.detail(id) });
      qc.invalidateQueries({ queryKey: memberKeys.all });
    },
  });
};

export const useDeleteMember = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => membersService.destroy(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: memberKeys.all }),
  });
};