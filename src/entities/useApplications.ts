// src\entities\useApplications.ts
import { applicationsService } from '@/services/applicationsService';
import { ApplicationsListParams, CommentRequest, PhotoConsentRequest, RefuseRequest } from '@/shared/types/requests';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';


export const applicationKeys = {
  all: ['applications'] as const,
  list: (params?: ApplicationsListParams) => [...applicationKeys.all, 'list', params] as const,
  detail: (id: number | string) => [...applicationKeys.all, 'detail', id] as const,
};

export const useApplications = (params?: ApplicationsListParams) =>
  useQuery({
    queryKey: applicationKeys.list(params),
    queryFn: () => applicationsService.list(params),
  });

export const useApplicationDetail = (id: number | string | undefined) =>
  useQuery({
    queryKey: applicationKeys.detail(id!),
    queryFn: () => applicationsService.detail(id!),
    enabled: !!id,
  });

export const useTakeApplication = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number | string) => applicationsService.take(id),
    onSuccess: (_, id) => {
      qc.invalidateQueries({ queryKey: applicationKeys.detail(id) });
      qc.invalidateQueries({ queryKey: applicationKeys.all });
    },
  });
};

export const useRefuseApplication = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number | string; data: RefuseRequest }) =>
      applicationsService.refuse(id, data),
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: applicationKeys.detail(id) });
      qc.invalidateQueries({ queryKey: applicationKeys.all });
    },
  });
};

export const useNoShowApplication = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number | string) => applicationsService.noShow(id),
    onSuccess: (_, id) => {
      qc.invalidateQueries({ queryKey: applicationKeys.detail(id) });
      qc.invalidateQueries({ queryKey: applicationKeys.all });
    },
  });
};

export const useAddComment = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number | string; data: CommentRequest }) =>
      applicationsService.addComment(id, data),
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: applicationKeys.detail(id) });
    },
  });
};

export const useNoCall = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, formData }: { id: number | string; formData: FormData }) =>
      applicationsService.noCall(id, formData),
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: applicationKeys.detail(id) });
      qc.invalidateQueries({ queryKey: applicationKeys.all });
    },
  });
};

export const usePhotoConsent = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ beneficiaryId, data }: { beneficiaryId: number | string; data: PhotoConsentRequest }) =>
      applicationsService.photoConsent(beneficiaryId, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: applicationKeys.all });
    },
  });
};