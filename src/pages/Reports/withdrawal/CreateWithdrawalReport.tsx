import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { TabPageLayout } from "@/shared/layouts/TabPageLayout";
import { Card } from "@/shared/ui/Card";
import { Button } from "@/shared/ui/Button";
import { ConfirmModal } from "@/shared/ui/ConfirmModal";
import { PATHS } from "@/paths";
import { WithdrawalReportForm, WithdrawalReportFormRef, WithdrawalReportFormValues } from "./WithdrawalReportForm";

export const CreateWithdrawalReport = () => {
  const navigate = useNavigate();
  const formRef = useRef<WithdrawalReportFormRef>(null);
  const [isOpenSuccess, setIsOpenSuccess] = useState(false);

  const handleSubmit = (values: WithdrawalReportFormValues) => {
    console.log("create withdrawal", values);
    setIsOpenSuccess(true);
  };

  return (
    <TabPageLayout title="Подать отчет о выемке">
      <div className="px-4 py-5 h-[80%] overflow-y-scroll flex flex-col bg-light-gray-white rounded-m">
        <WithdrawalReportForm ref={formRef} onSubmit={handleSubmit} />
      </div>

      <Card
        rounded="none"
        paddingTop="s"
        className="h-fit absolute bottom-0"
        paddingBottom="none"
      >
        <div className="w-full flex flex-col justify-center">
          <Button
            onClick={() => formRef.current?.submit()}
            variant="btn-B-GreenDefault-lg"
          >
            Отправить отчет
          </Button>
          <p className="font-caption-regular text-center text-light-gray-5 mt-4 px-2">
            Редактирование доступно 2 недели после отправки в списке отчетов
          </p>
        </div>
      </Card>

      <ConfirmModal
        isOpen={isOpenSuccess}
        onOpenChange={setIsOpenSuccess}
        onConfirm={() => {
          setIsOpenSuccess(false);
          navigate(PATHS.REPORTS.WRITE_OFF);
        }}
        confirmBtnVariant="danger"
        cancelBtnVariant="green"
        title="Отчёт о выемке подан"
        subtitle="Редактирование доступно 2 недели после отправки в списке отчетов"
        cancelBtnText="Ок"
        confirmBtnText="Есть списание"
        onCancel={() => {
          setIsOpenSuccess(false);
          navigate(PATHS.CURATOR.MAIN);
        }}
        isSingleBtn={false}
      />
    </TabPageLayout>
  );
};