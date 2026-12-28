// src/widgets/WithdrawalReports/WithdrawalReports.tsx
import { ReportCard } from "@/shared/ui/ReportCard";
import { EmptyState } from "@/shared/ui/EmptyState";
import { useWithdrawals } from "@/entities/useWithdrawals";
import { ReportCardSkeleton } from "@/shared/ui/ReportCardSkeleton";

export const WithdrawalReports = () => {
  const { data, isLoading, isError } = useWithdrawals();
  const list = data?.results ?? [];

  if (isLoading) {
    return (
      <div className="flex rounded-xs gap-4 flex-col justify-start items-start mb-13.5 overflow-auto px-4 py-5 bg-light-gray-white">
        {Array.from({ length: 4 }).map((_, i) => (
          <ReportCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <EmptyState
        title="Не удалось загрузить отчёты"
        subtitle="Попробуйте обновить страницу"
        showButton={false}
        className="min-h-full"
      />
    );
  }

  if (!list.length) {
    return (
      <EmptyState
        title="У вас пока нет отчётов"
        subtitle="После отправки первого отчёта о выемке он появится здесь."
        showButton={false}
        className="min-h-full"
      />
    );
  }

  return (
    <div className="flex rounded-xs gap-4 flex-col justify-start items-start mb-13.5 overflow-auto px-4 py-5 bg-light-gray-white">
      {list.map((w) => (
        <ReportCard
          key={`${w.id}-withdrawals`}
          report={{ kind: "withdrawal", ...w }}
        />
      ))}
    </div>
  );
};
