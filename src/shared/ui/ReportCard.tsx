// src/shared/ui/ReportCard/ReportCard.tsx
import { useNavigate } from "react-router-dom";
import { PATHS } from "@/paths";
import { Badge } from "./Badge";
import type { WithdrawalList } from "@/shared/types/withdrawals";
import type { DistributionList } from "@/shared/types/distributions";
import type { WriteOffList } from "@/shared/types/writeOffs";

/** Объединённый тип для карточки отчёта (данные из API). */
export type ReportCardData =
  | ({ kind: "withdrawal" } & WithdrawalList)
  | ({ kind: "distribution" } & DistributionList)
  | ({ kind: "info_letter" } & DistributionList)
  | ({ kind: "writeoff" } & WriteOffList);

export const ReportCard = ({ report }: { report: ReportCardData }) => {
  const navigate = useNavigate();

  const handleNavigate = () => {
    switch (report.kind) {
      case "writeoff":
        return navigate(PATHS.REPORTS.WRITE_OFF_DETAIL(String(report.id)));
      case "distribution":
        return navigate(PATHS.REPORTS.DISTRIBUTION_DETAIL(String(report.id)));
      case "info_letter":
        return navigate(PATHS.REPORTS.INFO_LETTER_DETAIL(String(report.id)));
      case "withdrawal":
      default:
        return navigate(PATHS.REPORTS.WITHDRAWAL_DETAIL(String(report.id)));
    }
  };

  const typeLabel =
    report.kind === "withdrawal"
      ? "Выемка"
      : report.kind === "distribution"
        ? "Ведомость"
        : report.kind === "info_letter"
          ? "Инфописьмо"
          : "Списание";

  const dateLabel =
    report.kind === "withdrawal"
      ? "Дата выемки"
      : report.kind === "writeoff"
        ? "Дата списания"
        : "Дата раздачи";

  const dateValue =
    report.kind === "withdrawal"
      ? report.withdrawal_date
      : report.kind === "writeoff"
        ? report.date
        : report.distribution_date;

  const weightValue =
    report.kind === "withdrawal"
      ? report.gross_weight
      : report.kind === "writeoff"
        ? report.weight
        : report.total_weight;

  const submittedValue =
    report.kind === "withdrawal"
      ? report.submitted_at
      : report.kind === "writeoff"
        ? report.submitted_at
        : report.submitted_at;

  const submittedLabel = submittedValue
    ? new Date(submittedValue).toLocaleDateString("ru-RU")
    : "—";

  const statusLabel = submittedValue ? "Отчёт подан" : "Черновик";

  return (
    <div
      role="button"
      onClick={handleNavigate}
      className="flex shrink-0 flex-col gap-3 cursor-pointer items-start w-full h-fit px-3 py-3.75 bg-light-gray-1 rounded-xs font-caption-regular"
    >
      <div className="flex justify-between w-full">
        <Badge label={typeLabel} bgColor="bg-light-gray-white" />
        <Badge
          label={statusLabel}
          bgColor={
            statusLabel === "Отчёт подан"
              ? "bg-light-brand-green"
              : "bg-light-gray-white"
          }
          labelColor={
            statusLabel === "Отчёт подан"
              ? "text-light-gray-white"
              : "text-light-gray-black"
          }
        />
      </div>

      {/* Причины списания */}
      {report.kind === "writeoff" && report.reasons_display.length > 0 && (
        <div className="flex flex-col w-full gap-1.5">
          <p className="text-light-gray-5 text-left">Причина списания</p>
          <div className="flex flex-wrap gap-2 mt-0.5">
            {report.reasons_display.map((reason, i) => (
              <Badge key={i} label={reason} bgColor="bg-light-gray-white" />
            ))}
          </div>
        </div>
      )}

      {/* Адрес магазина (выемка) */}
      {report.kind === "withdrawal" && (
        <div className="flex flex-col w-full">
          <p className="font-bodytext-regular text-left">
            {report.store_number} — {report.store_brand}
          </p>
          <p className="text-light-gray-5 text-left">{report.city}</p>
        </div>
      )}

      {/* Дата / вес / наборы */}
      <div className="flex flex-col justify-between w-full">
        <div className="flex justify-between text-left text-light-gray-5">
          <p className="flex-1">{dateLabel}</p>
          <p className="flex-1">Вес</p>
          {(report.kind === "distribution" || report.kind === "info_letter") && (
            <p className="flex-1 ml-1.75">Наборы</p>
          )}
        </div>
        <div className="flex justify-between text-left">
          <p className="flex-1">{dateValue}</p>
          <p className="flex-1">{weightValue} кг</p>
          {(report.kind === "distribution" || report.kind === "info_letter") && (
            <p className="flex-1 ml-1.75">{report.sets_count} шт</p>
          )}
        </div>
      </div>

      {/* Подвал */}
      <div className="flex flex-col items-start text-start">
        <p className="text-light-gray-5">
          Подан<span className="ml-0.5">{submittedLabel}</span>
        </p>
      </div>
    </div>
  );
};