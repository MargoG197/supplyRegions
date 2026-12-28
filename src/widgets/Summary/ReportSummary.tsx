// src/entities/ReportSummary.tsx (или где лежит)
import { useReconciliation } from "@/entities/useReconciliation";
import { StockInfo } from "@/shared/ui/StockInfo";

export const ReportSummary = () => {
  const currentYear = new Date().getFullYear();
  const { data, isLoading, isError } = useReconciliation(currentYear);

  if (isLoading) return <div>Загрузка…</div>;
  if (isError || !data) return <div>Не удалось загрузить сводку</div>;

  return (
    <div className="flex justify-between items-center w-full">
      <div className="flex justify-between grow w-full max-w-[48.5%]">
        <div className="font-bodytext-regular gap-1 text-light-gray-5 dark:text-light-gray-4 flex flex-col justify-between items-start">
          <div>Выемки</div>
          <span>Списания</span>
          <span>Раздачи</span>
        </div>

        <div className="font-bodytext-regular gap-1 text-light-gray-black dark:text-light-gray-white flex flex-col justify-between items-end">
          <div>{data.total_withdrawn} кг</div>
          <span>{data.total_written_off} кг</span>
          <span>{data.total_distributed} кг</span>
        </div>
      </div>
      <StockInfo weight={data.balance} />
    </div>
  );
};
