// src/entities/useOrgCategories.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { orgCategoriesService } from '@/services/orgCategoriesService';
import { OrgCategoriesQuery, OrgCategory } from '@/shared/types/organisations';


export const orgCategoryKeys = {
  all: ['org-categories'] as const,
  list: (params?: OrgCategoriesQuery) =>
    [...orgCategoryKeys.all, 'list', params] as const,
  detail: (id: number) => [...orgCategoryKeys.all, 'detail', id] as const,
};

export const useOrgCategories = (params?: OrgCategoriesQuery) =>
  useQuery({
    queryKey: orgCategoryKeys.list(params),
    queryFn: () => orgCategoriesService.list(params),
  });

export const useOrgCategoryDetail = (id: number | undefined) =>
  useQuery({
    queryKey: orgCategoryKeys.detail(id!),
    queryFn: () => orgCategoriesService.detail(id!),
    enabled: !!id,
  });

export const useCreateOrgCategory = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: OrgCategory) => orgCategoriesService.create(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: orgCategoryKeys.all }),
  });
};

export const useUpdateOrgCategory = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: OrgCategory }) =>
      orgCategoriesService.update(id, data),
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: orgCategoryKeys.detail(id) });
      qc.invalidateQueries({ queryKey: orgCategoryKeys.all });
    },
  });
};

export const usePatchOrgCategory = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<OrgCategory> }) =>
      orgCategoriesService.patch(id, data),
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: orgCategoryKeys.detail(id) });
      qc.invalidateQueries({ queryKey: orgCategoryKeys.all });
    },
  });
};

export const useDeleteOrgCategory = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => orgCategoriesService.destroy(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: orgCategoryKeys.all }),
  });
};