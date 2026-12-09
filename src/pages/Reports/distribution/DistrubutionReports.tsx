
import { mockDistrubutionsData } from "@/shared/types/constants";
import { ReportCard } from "@/shared/ui/ReportCard";

// interface ReportsProps {
//   requests: RequestItem[];
//   /** Режим работы: просмотр (клик открывает) или выбор (клик выбирает) */
//   mode?: 'view' | 'select';
//   /** Колбэк для режима 'select' (выбор карточки) */
//   setRequests?: Dispatch<SetStateAction<RequestItem[]>>;
//   /** Колбэк для режима 'view' (клик по карточке для открытия) */
//   onCardClick?: (id: string) => void;
// }

export const DistrubutionReports = () => {
  return (
    <div className="flex rounded-xs gap-4 flex-col justify-start items-start max-h-[93%] overflow-auto px-4 py-5 mb-1 bg-light-gray-white">
      {mockDistrubutionsData.map((data) => (
        <ReportCard report={data} key={data.id+'distribution'} />
      ))}
    </div>
  );
};
