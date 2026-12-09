import { useNavigate } from "react-router-dom";
import { IReportsData } from "../types/constants";
import { Chip } from "./Chip";
import { PATHS } from "@/paths";

export const ReportCard = ({ report }: { report: IReportsData }) => {
  const navigate = useNavigate();

  const getDateLabel = (type: string) => {
    switch (type) {
      case "Списание":
        return "Дата списания";
      case "Ведомость":
        return "Дата раздачи";
      case "Инфописьмо":
        return "Дата раздачи";
      default:
        return "Дата выемки";
    }
  };

  const handleNavigate = () => {
    switch (report.type) {
      case "Списание":
        return navigate(PATHS.REPORTS.WRITE_OFF_DETAIL(report.id));
      case "Ведомость":
        return navigate(PATHS.REPORTS.DISTRIBUTION_DETAIL(report.id));
      case "Инфописьмо":
        return navigate(PATHS.REPORTS.INFO_LETTER_DETAIL(report.id));
      case "Выемка":
      default:
        return navigate(PATHS.REPORTS.WITHDRAWAL_DETAIL(report.id));
    }
  };

  const data = report as typeof report & {
    reasons?: string[];
    setsCount?: number;
  };

  const showSets = (report.type === "Ведомость" || report.type === "Инфописьмо") && data.sets !== undefined;

  return (
    <div
      role="button"
      onClick={handleNavigate}
      className="flex shrink-0 flex-col gap-3 cursor-pointer items-start w-full h-fit px-3 py-3.75 bg-light-gray-1 rounded-xs font-caption-regular"
    >
      <div className="flex justify-between w-full">
        <Chip label={report.type} bgColor="bg-light-gray-white" />
        <Chip
          label={report.status}
          bgColor={
            report.status == "Только просмотр"
              ? "bg-light-gray-white"
              : "bg-light-brand-green"
          }
          labelColor={
            report.status == "Только просмотр"
              ? "text-light-gray-black"
              : "text-light-gray-white"
          }
        />
      </div>

      {/* Блок Причин списания (только для Списания) */}
      {report.type === "Списание" && data.reasons && data.reasons.length > 0 && (
        <div className="flex flex-col w-full gap-1.5">
          <p className="text-light-gray-5 text-left">Причина списания</p>
          <div className="flex flex-wrap gap-2 mt-0.5">
            {data.reasons.map((reason: string, i: number) => (
              <Chip key={i} label={reason} bgColor="bg-light-gray-white" />
            ))}
          </div>
        </div>
      )}

      {/* Блок Адреса (только для Выемки) */}
      {report.type === "Выемка" && report.address && (
        <div className="flex flex-col w-full">
          <p className="font-bodytext-regular text-left">{report.address.label}</p>
          <p className="text-light-gray-5 text-left">{report.address.description}</p>
        </div>
      )}

      {/* Блок Даты, Веса и Наборов */}
      <div className="flex flex-col justify-between w-full ">
        <div className="flex justify-between text-left text-light-gray-5">
          {report.type && <p className="flex-1">{getDateLabel(report.type)}</p>}
          <p className="flex-1 ml-1.5">Вес</p>
          {showSets && <p className="flex-1 ml-1.75">Наборы</p>}
        </div>
        
        <div className="flex justify-between text-left">
          <p className="flex-1 ">{report.date}</p>
          <p className="flex-1 ml-1.5">{report.weight}</p>
          {showSets && <p className="flex-1 ml-1.75">{data.sets} шт</p>}
        </div>
      </div>

      {/* Подвал */}
      <div className="flex flex-col items-start text-start">
        <p className="text-light-gray-5">Подан<span className="ml-0.5">{report.submitted}</span></p>
        { report.edit_deadline && <p className="mt-0.5">Редактирование включительно до {report.edit_deadline}</p>}
      </div>
    </div>
  );
};