// src/entities/useCurators.ts
import { useQuery, useMutation } from '@tanstack/react-query';

import type {
  CopyEmailsRequest,
  CuratorsExportQuery,
  CuratorsQuery,
} from '@/shared/types/curators';
import { curatorsService } from '@/services/curatorService';

export const curatorKeys = {
  all: ['curators'] as const,
  list: (params?: CuratorsQuery) => [...curatorKeys.all, 'list', params] as const,
  detail: (id: number) => [...curatorKeys.all, 'detail', id] as const,
  activities: (id: number) => [...curatorKeys.all, 'activities', id] as const,
  beneficiaries: (id: number) => [...curatorKeys.all, 'beneficiaries', id] as const,
  qr: (id: number) => [...curatorKeys.all, 'qr', id] as const,
  stores: (id: number) => [...curatorKeys.all, 'stores', id] as const,
  surveys: (id: number) => [...curatorKeys.all, 'surveys', id] as const,
  export: (params?: CuratorsExportQuery) => [...curatorKeys.all, 'export', params] as const,
};

export const useCurators = (params?: CuratorsQuery) =>
  useQuery({
    queryKey: curatorKeys.list(params),
    queryFn: () => curatorsService.list(params),
  });

export const useCuratorDetail = (id: number | undefined) =>
  useQuery({
    queryKey: curatorKeys.detail(id!),
    queryFn: () => curatorsService.detail(id!),
    enabled: !!id,
  });

export const useCuratorActivities = (id: number | undefined) =>
  useQuery({
    queryKey: curatorKeys.activities(id!),
    queryFn: () => curatorsService.activities(id!),
    enabled: !!id,
  });

export const useCuratorBeneficiaries = (id: number | undefined) =>
  useQuery({
    queryKey: curatorKeys.beneficiaries(id!),
    queryFn: () => curatorsService.beneficiaries(id!),
    enabled: !!id,
  });

export const useCuratorQr = (id: number | undefined) =>
  useQuery({
    queryKey: curatorKeys.qr(id!),
    queryFn: () => curatorsService.qr(id!),
    enabled: !!id,
  });

export const useCuratorStores = (id: number | undefined) =>
  useQuery({
    queryKey: curatorKeys.stores(id!),
    queryFn: () => curatorsService.stores(id!),
    enabled: !!id,
  });

export const useCuratorSurveys = (id: number | undefined) =>
  useQuery({
    queryKey: curatorKeys.surveys(id!),
    queryFn: () => curatorsService.surveys(id!),
    enabled: !!id,
  });

export const useCuratorExport = (params?: CuratorsExportQuery) =>
  useQuery({
    queryKey: curatorKeys.export(params),
    queryFn: () => curatorsService.export(params),
  });

export const useCopyCuratorEmails = () =>
  useMutation({
    mutationFn: (data: CopyEmailsRequest) => curatorsService.copyEmails(data),
  });