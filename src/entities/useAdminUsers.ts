// src/entities/useAdminUsers.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { adminUsersService } from '@/services/adminUsersService';

export const adminUserKeys = {
  all: ['admin-users'] as const,
  inviteLink: (userId: number) =>
    [...adminUserKeys.all, 'invite-link', userId] as const,
};

export const useInviteLink = (userId: number | undefined) =>
  useQuery({
    queryKey: adminUserKeys.inviteLink(userId!),
    queryFn: () => adminUsersService.inviteLink(userId!),
    enabled: !!userId,
  });

export const useResendInvite = () =>
  useMutation({
    mutationFn: (userId: number) => adminUsersService.resendInvite(userId),
  });

export const useBlockUser = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (userId: number) => adminUsersService.block(userId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: adminUserKeys.all });
    },
  });
};

export const useUnblockUser = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (userId: number) => adminUsersService.unblock(userId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: adminUserKeys.all });
    },
  });
};

export const useArchiveUser = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (userId: number) => adminUsersService.archive(userId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: adminUserKeys.all });
    },
  });
};

export const useRestoreUser = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (userId: number) => adminUsersService.restore(userId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: adminUserKeys.all });
    },
  });
};