import { useNavigate } from "react-router-dom";
import { IReportsData } from "../types/constants";
import { Chip } from "./Chip";
import { PATHS } from "@/paths";

  

export const ReportCard = ({ report }: { report: IReportsData }) => {
const navigate = useNavigate();


  return (
    <div role="button" onClick={() => navigate(PATHS.REPORTS.REPORT_DETAIL(report.id))} className="flex shrink-0 flex-col gap-3 cursor-pointer items-start w-full h-fit px-3 pt-4 pb-3.5 bg-light-gray-1 rounded-xs font-caption-regular">
      <div className="flex justify-between w-full">
        <Chip label={report.type} bgColor="bg-light-gray-white" />
        <Chip
          label={report.status}
          bgColor={report.status == "Только просмотр" ? "bg-light-gray-white" :"bg-light-brand-green"}
          labelColor={report.status == "Только просмотр" ? "text-light-gray-black" : "text-light-gray-white" }
        />
      </div>
      <div className="flex flex-col w-full">
        <p className="font-bodytext-regular text-left">{report.address.label}</p>
        <p className=" text-light-gray-5 text-left">{report.address.description}</p>
      </div>
      <div className="flex flex-col justify-between w-full">
        <div className="flex justify-between text-left text-light-gray-5"><p className="w-[50%]">Дата выемки</p><p  className="w-[50%]">Вес</p></div>
        <div className="flex  justify-between text-left "><p  className="w-[50%]">{report.date}</p><p  className="w-[50%]">{ report.weight}</p></div>
      </div>
      <div className="flex flex-col items-start text-start">
        <p className="text-light-gray-5">{report.submitted}</p>
        <p className="mt-0.5">{report.edit_deadline}</p>
      </div>
    </div>
  );
};
