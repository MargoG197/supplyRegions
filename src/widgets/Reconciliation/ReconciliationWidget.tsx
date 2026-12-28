import { Card } from "@/shared/ui/Card";
import { ActionCard } from "@/shared/ui/ActionCard";
import { Button } from "@/shared/ui/Button";
import { ReportSummary } from "@/widgets/Summary/ReportSummary";
import { useNavigate } from "react-router-dom";
import { PATHS } from "@/paths";
import { useDistributions } from "@/entities/useDistributions";

export const ReconciliationWidget = () => {
  const navigate = useNavigate();
  const currentYear = new Date().getFullYear();

  const { data: distributionsData } = useDistributions();

  const latestReport = (() => {
    const list = distributionsData?.results ?? [];
    if (!list.length) return null;
    return [...list].sort((a, b) => {
      const aTime = new Date(a.submitted_at ?? a.distribution_date).getTime();
      const bTime = new Date(b.submitted_at ?? b.distribution_date).getTime();
      return bTime - aTime;
    })[0];
  })();

  const handleGoToLatestReport = () => {
    if (!latestReport) {
      navigate(PATHS.REPORTS.DISTRIBUTIONS);
      return;
    }
    switch (latestReport.report_kind) {
      case "vedomost":
        navigate(PATHS.REPORTS.DISTRIBUTION_DETAIL(latestReport.id));
        break;
      case "info_letter":
        navigate(PATHS.REPORTS.INFO_LETTER_DETAIL(latestReport.id));
        break;
      default:
        navigate(PATHS.REPORTS.ROOT);
    }
  };

  const gotoReports = () => {
    navigate(PATHS.REPORTS.ROOT);
  };

  return (
    <Card
      title={`Сверка за ${currentYear} год`}
      paddingTop="l"
      paddingBottom="l"
    >
      <div className="flex flex-col gap-4 pt-1">
        <ReportSummary />
        {latestReport && (
          <ActionCard
            label={`Последний отчет о раздаче ${
              latestReport.submitted_at
                ? new Date(latestReport.submitted_at).toLocaleDateString("ru-RU")
                : latestReport.distribution_date
            }`}
            className="-mt-px"
            onClick={handleGoToLatestReport}
          />
        )}
        <Button onClick={gotoReports} variant="btn-B-WhiteDefault-lg">
          Смотреть отчеты
        </Button>
      </div>
    </Card>
  );
};