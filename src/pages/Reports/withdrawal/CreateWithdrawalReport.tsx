import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { TabPageLayout } from "@/shared/layouts/TabPageLayout";
import { Card } from "@/shared/ui/Card";
import { Button } from "@/shared/ui/Button";
import { ConfirmModal } from "@/shared/ui/ConfirmModal";
import { PATHS } from "@/paths";
import {
  WithdrawalReportForm,
  WithdrawalReportFormRef,
  WithdrawalReportFormValues,
} from "./WithdrawalReportForm";
import { withdrawalsService } from "@/services/withdrawalsService";
import { parseApiError } from "@/shared/api/http";
import { InfoBox } from "@/shared/ui/InfoBox";
import { toIsoDate } from "@/lib/formatDate";

export const CreateWithdrawalReport = () => {
  const navigate = useNavigate();
  const formRef = useRef<WithdrawalReportFormRef>(null);
  const [isOpenSuccess, setIsOpenSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (values: WithdrawalReportFormValues) => {
    setError(null);
    setIsSubmitting(true);
    try {
      // 1. Создать выемку
      const created = await withdrawalsService.create({
        store: values.store ? Number(values.store) : null,
        withdrawal_date: toIsoDate(values.withdrawal_date),
        gross_weight: values.gross_weight,
        net_weight: values.net_weight,
      });

      // 2. Акт (ровно 1)
      if (values.actFile) {
        await withdrawalsService.attachment(created.id, {
          kind: "act",
          file: values.actFile,
        });
      }

      // 3. Фото (≤3)
      for (const photo of values.photos) {
        await withdrawalsService.attachment(created.id, {
          kind: "photo",
          file: photo,
        });
      }

      // 4. Submit
      await withdrawalsService.submit(created.id);

      setIsOpenSuccess(true);
    } catch (e) {
      const err = parseApiError(e);
      if (err.status === 400) setError(err.message || "Проверьте данные");
      else if (err.status === 403) setError("Нет доступа");
      else setError(err.message || "Не удалось отправить отчёт");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <TabPageLayout title="Подать отчет о выемке">
      <div className="px-4 py-5 h-[80%] overflow-y-scroll flex flex-col bg-light-gray-white rounded-m">
        {error && (
          <InfoBox
            variant="error"
            className="mb-4"
            onClose={() => setError(null)}
          >
            {error}
          </InfoBox>
        )}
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
            disabled={isSubmitting}
            onClick={() => formRef.current?.submit()}
            variant="btn-B-GreenDefault-lg"
          >
            {isSubmitting ? "Отправка…" : "Отправить отчет"}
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
