// src/entities/useAdminReports.ts
import { useQuery } from '@tanstack/react-query';
import { adminReportsService } from '@/services/adminReportsService';

export const adminReportKeys = {
  all: ['admin-reports'] as const,
  summary: (params?: Record<string, unknown>) =>
    [...adminReportKeys.all, 'summary', params] as const,
  summaryDrilldown: (params?: Record<string, unknown>) =>
    [...adminReportKeys.all, 'summary-drilldown', params] as const,
  monitoring: () => [...adminReportKeys.all, 'monitoring'] as const,
};

export const useAdminSummary = (params?: Record<string, unknown>) =>
  useQuery({
    queryKey: adminReportKeys.summary(params),
    queryFn: () => adminReportsService.summary(params),
  });

export const useAdminSummaryDrilldown = (params?: Record<string, unknown>) =>
  useQuery({
    queryKey: adminReportKeys.summaryDrilldown(params),
    queryFn: () => adminReportsService.summaryDrilldown(params),
  });

export const useAdminMonitoring = () =>
  useQuery({
    queryKey: adminReportKeys.monitoring(),
    queryFn: () => adminReportsService.monitoring(),
  });