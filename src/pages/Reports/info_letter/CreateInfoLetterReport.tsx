import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { TabPageLayout } from "@/shared/layouts/TabPageLayout";
import { Card } from "@/shared/ui/Card";
import { Button } from "@/shared/ui/Button";
import { ConfirmModal } from "@/shared/ui/ConfirmModal";
import { PATHS } from "@/paths";
import { InfoLetterReportForm, InfoLetterReportFormRef, InfoLetterReportFormValues } from "./InfoLetterReportForm";

export const CreateInfoLetterReport = () => {
  const navigate = useNavigate();
  const formRef = useRef<InfoLetterReportFormRef>(null);
  const [isOpenSuccess, setIsOpenSuccess] = useState(false);

  const handleSubmit = (values: InfoLetterReportFormValues) => {
    console.log("create info letter", values);
    setIsOpenSuccess(true);
  };

  return (
    <>
      <TabPageLayout title="Подать отчет о раздаче">
        <div className="h-[83%] overflow-y-scroll flex flex-col gap-1">
          <InfoLetterReportForm ref={formRef} onSubmit={handleSubmit} />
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
              Подать отчёт о раздаче
            </Button>
            <p className="font-caption-regular text-center text-light-gray-5 mt-4 px-2">
              Редактирование доступно 2 недели после отправки в списке отчетов
            </p>
          </div>
        </Card>
      </TabPageLayout>

      <ConfirmModal
        isOpen={isOpenSuccess}
        onOpenChange={setIsOpenSuccess}
        onConfirm={() => {
          setIsOpenSuccess(false);
          navigate(PATHS.CURATOR.MAIN);
        }}
        title="Отчёт о раздаче подан"
        subtitle="Редактирование доступно 2 недели после отправки в списке отчетов"
        confirmBtnText="На главную"
        isSingleBtn
      />
    </>
  );
};