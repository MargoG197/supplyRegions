import { Card } from "@/shared/ui/Card";
import { StatusCard } from "@/shared/ui/StatusCard";
import { Button } from "@/shared/ui/Button";
import { useNavigate } from "react-router-dom";
import { PATHS } from "@/paths";
import { useApplications } from "@/entities/useApplications";

export const RequestsSummaryWidget = () => {
  const navigate = useNavigate();

  const { data: newData } = useApplications({ status: "new" });
  const { data: allData } = useApplications();

  const newCount = newData?.count ?? 0;
  const unprocessedCount = newData?.count ?? 0; // «не обработанные» = new
  const criticalCount =
    allData?.results.filter((a) => a.is_critical).length ?? 0;

  const handleGoToRequestsWithStatus = (status?: string) => {
    const url = status ? `${PATHS.REQUESTS}?status=${status}` : PATHS.REQUESTS;
    navigate(url);
  };

  return (
    <Card
      title="Заявки нуждающихся"
      rounded="none"
      paddingTop="l"
      paddingBottom="l"
    >
      <div className="flex flex-col gap-2 w-full pt-1 pb-4 max-w-125">
        <StatusCard
          label="Новые заявки"
          value={newCount}
          className="bg-[#D6E8FF]"
          textClassName="text-[#00468C]"
          onClick={() => handleGoToRequestsWithStatus("new")}
        />
        <StatusCard
          label="Не обработанные заявки"
          value={unprocessedCount}
          className="bg-light-bg-warning-secondary"
          textClassName="text-light-text-warning-default"
          onClick={() => handleGoToRequestsWithStatus("new")}
        />
        <StatusCard
          label="Критические заявки"
          value={criticalCount}
          className="bg-light-red-secondary"
          textClassName="text-light-error-red-secondary"
          onClick={() => handleGoToRequestsWithStatus("critical")}
        />
      </div>
      <div className="flex flex-col w-full max-w-125">
        <Button
          onClick={() => handleGoToRequestsWithStatus()}
          variant="btn-B-WhiteDefault-lg"
        >
          Перейти ко всем заявкам
        </Button>
      </div>
    </Card>
  );
};