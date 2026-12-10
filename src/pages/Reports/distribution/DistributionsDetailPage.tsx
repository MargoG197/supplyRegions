import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useMemo, useRef, useState } from "react";
import classNames from "classnames";
import { BaseView } from "@/shared/ui/BaseView";
import { Card } from "@/shared/ui/Card";
import { Button } from "@/shared/ui/Button";
import { EmptyState } from "@/shared/ui/EmptyState";
import { ConfirmModal } from "@/shared/ui/ConfirmModal";
import { mockDistrubutionsData } from "@/shared/types/constants";
import {
  DistributionReportForm,
  DistributionReportFormRef,
  DistributionReportFormValues,
} from "./DistributionReportForm";

const EDITABLE_KEYS: (keyof DistributionReportFormValues)[] = [
  "date",
  "weight",
  "sets",
  "numberOfFamilyMembers",
  "actFile",
  "photos",
  "requests",
];

export const DistributionsDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const report = mockDistrubutionsData.find((r) => r.id == id);

  const formRef = useRef<DistributionReportFormRef>(null);

  const [isEditing, setIsEditing] = useState(false);
  const [isOpenSuccess, setIsOpenSuccess] = useState(false);
  const [isOpenExit, setIsOpenExit] = useState(false);
  const [isFormValid, setIsFormValid] = useState(false);

  const [initialValues, setInitialValues] =
    useState<DistributionReportFormValues | null>(null);
  const [currentValues, setCurrentValues] =
    useState<DistributionReportFormValues | null>(null);

  useEffect(() => {
    if (!report) return;

    const timer = setTimeout(() => {
      const data: DistributionReportFormValues = {
        ...report,
        requests: report.requests || [], // TODO: подтянуть прикреплённые заявки отчёта
        actFile: null,
        photos: [],
        numberOfFamilyMembers: "",
      };
      setInitialValues(data);
      setCurrentValues(data);
    }, 0);

    return () => clearTimeout(timer);
  }, [report]);

  const isDirty = useMemo(() => {
    if (!initialValues || !currentValues) return false;
    return EDITABLE_KEYS.some(
      (k) =>
        JSON.stringify(initialValues[k]) !== JSON.stringify(currentValues[k]),
    );
  }, [initialValues, currentValues]);

  const handleSubmit = (values: DistributionReportFormValues) => {
    if (!isEditing) {
      setIsEditing(true);
      return;
    }
    // PATCH values
    console.log("update", values);
    setIsOpenSuccess(true);
  };

  const isViewOnly =
    report?.status === "Только просмотр" || !report?.edit_deadline;

  const handleButtonClick = () => {
    if (isViewOnly) {
      navigate(-1);
      return;
    }
    if (!isEditing) {
      setIsEditing(true);
      return;
    }
    formRef.current?.submit();
  };

  const handleCancel = () => {
    if (isDirty) {
      setIsOpenExit(true);
    } else {
      handleGoBack();
    }
  };

  const handleGoBack = () => {
    navigate(-1);
  };

  if (!report || !initialValues) {
    return (
      <EmptyState title="Здесь будут детали отчета" onBack={handleGoBack} />
    );
  }

  return (
    <div className="flex flex-col font-caption-regular min-h-screen bg-light-gray-1 dark:bg-light-gray-black">
      <BaseView
        title="Отчёт о раздаче"
        onOpenChange={handleCancel}
        showOnBack={true}
      >
        <div
          className={classNames(
            "flex flex-col items-start text-start justify-start overflow-auto rounded-m",
            isDirty ? "mb-32.5" : "mb-20.75",
          )}
        >
          <DistributionReportForm
            key={initialValues.id}
            ref={formRef}
            initialValues={initialValues}
            disabled={!isEditing}
            onSubmit={handleSubmit}
            onChange={setCurrentValues}
            onValidChange={setIsFormValid}
          />
        </div>
        <Card
          rounded="none"
          borderTop={true}
          paddingTop="s"
          className="h-fit absolute bottom-0"
          paddingBottom="l"
        >
          <div className="w-full flex flex-col justify-center">
            <Button
              disabled={!isViewOnly && isEditing && (!isDirty || !isFormValid)}
              onClick={handleButtonClick}
              variant="btn-B-GreenDefault-lg"
            >
              {isViewOnly
                ? "Ок"
                : isEditing
                  ? "Сохранить изменения"
                  : "Редактировать"}
            </Button>
            {!isViewOnly && isEditing && isDirty && (
              <Button
                className="mt-1"
                onClick={handleCancel}
                variant="btn-plain"
              >
                Отмена
              </Button>
            )}
          </div>
        </Card>
      </BaseView>

      <ConfirmModal
        isOpen={isOpenSuccess}
        onOpenChange={setIsOpenSuccess}
        onConfirm={() => {
          setIsOpenSuccess(false);
          handleGoBack();
        }}
        title="Отчёт обновлён"
        subtitle="Вы можете вернуться к списку отчётов"
        confirmBtnText="Ок"
        isSingleBtn={true}
      />
      <ConfirmModal
        isOpen={isOpenExit}
        onOpenChange={setIsOpenExit}
        onConfirm={() => {
          setIsOpenExit(false);
          handleGoBack();
        }}
        title="Выйти без сохранения?"
        subtitle="Изменения в отчёте не сохранятся"
        cancelBtnText="Продолжить"
        confirmBtnText="Выйти"
        confirmBtnVariant="danger"
        onCancel={() => {
          setIsOpenExit(false);
        }}
        isSingleBtn={false}
      />
    </div>
  );
};
