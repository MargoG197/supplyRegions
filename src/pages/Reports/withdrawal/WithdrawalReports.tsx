
import { mockReportsData } from "@/shared/types/constants";
import { ReportCard } from "@/shared/ui/ReportCard";
import { EmptyState } from "@/shared/ui/EmptyState";
// interface ReportsProps {
//   requests: RequestItem[];
//   /** Режим работы: просмотр (клик открывает) или выбор (клик выбирает) */
//   mode?: 'view' | 'select';
//   /** Колбэк для режима 'select' (выбор карточки) */
//   setRequests?: Dispatch<SetStateAction<RequestItem[]>>;
//   /** Колбэк для режима 'view' (клик по карточке для открытия) */
//   onCardClick?: (id: string) => void;
// }



export const WithdrawalReports = () => {
  const isListEmpty = !mockReportsData || mockReportsData.length === 0;

  if (isListEmpty) {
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
      {mockReportsData.map((data) => (
        <ReportCard report={data} key={`${data.id}-withdrawals`} />
      ))}
    </div>
  );
};