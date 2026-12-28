import { Card } from "~/shared/ui/Card";
import { WriteOffWidget } from "@/widgets/Reports/WriteOffWidget";
import { QrCodes } from "@/widgets/QrCodes/QrCodes";
import { WithdrawalReportWidget } from "@/widgets/Reports/WithdrawalReportWidget";
import { KnowledgeBaseWidget } from "@/widgets/KnowledgeBase/KnowledgeBaseWidget";
import { DistributionWidget } from "@/widgets/Reports/DistributionWidget";
import { InstallAppBanner } from "@/widgets/intsallAppBanner/InstallAppBanner";
import { RequestsSummaryWidget } from "@/widgets/RequestsSummary/RequestsSummaryWidget";
import { ReconciliationWidget } from "@/widgets/Reconciliation/ReconciliationWidget";

export const MainTab = () => {

  return (
    <div className="flex flex-col gap-1">
      <ReconciliationWidget />
      <Card>
        <div className="flex flex-col gap-4 justify-between">
          <div className="flex justify-between gap-4">
            <WithdrawalReportWidget mainScreen={true} />
            <DistributionWidget />
          </div>
          <WriteOffWidget />
        </div>
      </Card>
      <RequestsSummaryWidget />
      <Card paddingTop="l" paddingBottom="l">
        <div className="flex justify-between gap-4">
          <QrCodes />
          <KnowledgeBaseWidget />
        </div>
      </Card>
      <InstallAppBanner />
    </div>
  );
};
