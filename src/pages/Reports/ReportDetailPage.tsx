// pages/Requests/RequestDetailPage.tsx
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/shared/ui/Button";
import { mockReportsData } from "@/shared/types/constants";
import { BaseView } from "@/shared/ui/BaseView";
import { Card } from "@/shared/ui/Card";
import { InfoBox } from "@/shared/ui/InfoBox";
import paper from "@/assets/paper.jpg";

import { useState } from "react";

import { EmptyState } from "@/shared/ui/EmptyState";
import { Chip } from "@/shared/ui/Chip";
import { FormSelect } from "@/shared/ui/Form/FormSelect";
import { FormInput } from "@/shared/ui/Form/FormInput";
import { formatDateInput } from "@/lib/formatDate";
import { FormFileUpload } from "@/shared/ui/Form/FormFileUpload";
import { AttachedFile } from "@/shared/ui/Form/AttachedFile";
import { mergePhotos } from "@/shared/utils/helperFunctions";
import { AttachedPhoto } from "@/shared/ui/Form/AttachedPhoto";
import classNames from "classnames";
import { ConfirmModal } from "@/shared/ui/ConfirmModal";

export const ReportDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const report = mockReportsData.find((r) => r.id == id);
  const [address, setAddress] = useState(report?.address.value);
  const [date, setDate] = useState(report?.date);
  const [weight, setWeight] = useState(report?.weight);
  const [actFile, setActFile] = useState<File | null>(null);
  const [photos, setPhotos] = useState<File[]>([]);
  const [isOpenSuccess, setIsOpenSuccess] = useState(false);
  const [isEditind, setIsEditing] = useState(false);
  // Тестовые данные для селекта

  const removePhoto = (index: number) => {
    setPhotos((prev) => prev.filter((_, i) => i !== index));
  };
  const handleSubmit = () => {
    // setIsOpen(false);
    if (isEditind) {
      setIsOpenSuccess(true);
    } else {
      setIsEditing(true);
    }
  };

  const handleFilesSelect = (files: File[]) => {
    setPhotos((prev) => mergePhotos(prev, files));
  };

  // const [isOpenResolveRequest, setIsOpenResolveRequest] = useState(false);

  const navigate = useNavigate();

  const handleGoBack = () => {
    navigate(-1);
  };

  if (!report) {
    return (
      <EmptyState title="Здесь будут детали отчета" onBack={handleGoBack} />
    );
  }

  // const badgeInfo = REQUEST_STATUS_MAP[request?.status];
  // const handleSubmit = () => {
  //   if (request.status === "in_work") {
  //     setIsOpenResolveRequest((prev) => !prev);
  //   }
  // };

  return (
    <div className="flex flex-col font-caption-regular min-h-screen bg-light-gray-1 dark:bg-light-gray-black">
      <BaseView
        title="Отчёт о выемке"
        onOpenChange={() => handleGoBack()}
        showOnBack={true}
      >
        <div
          className={classNames(
            "flex flex-col items-start text-start justify-start gap-4 py-5 px-4 overflow-auto rounded-m bg-light-gray-white",
            isEditind ? "h-[81%]" : "h-[88%]",
          )}
        >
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
          <p className="text-light-gray-5 ">{report.submitted}</p>
          <InfoBox variant="info" onClose={() => {}}>
            Редактирование доступно до 20.11.2026 включительно
          </InfoBox>
          <FormSelect
            disabled={!isEditind}
            label="Адрес магазина"
            placeholder="Выберите магазин"
            options={[report.address]}
            value={address ||''}
            onChange={(val) => setAddress(val)}
          />
          <FormInput
            disabled={!isEditind}
            label="Дата"
            placeholder="ДД.ММ.ГГГГ"
            value={date}
            onChange={(e) => setDate(formatDateInput(e.target.value))}
            hint="Корректный формат ДД.ММ.ГГГГ"
            inputMode="numeric"
            mode="date"
          />
          {/* Вес (Инпут) */}
          <FormInput
            disabled={!isEditind}
            label="Вес, кг"
            placeholder="0.00"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            hint="Например, 26.8"
            mode="weight"
            step="0.1"
          />
          <div className="flex flex-col gap-2">
            <FormFileUpload
              disabled={!isEditind}
              label="Акт (1 файл)"
              buttonText="Прикрепить акт"
              mode="document"
              onFilesSelect={(files) => setActFile(files[0] || null)}
              gap={"mr-3.5"}
            />
            {actFile && (
              <AttachedFile
                onRemove={isEditind ? () => setActFile(null) : () => {}}
                src={paper}
              />
            )}
          </div>
          <FormFileUpload
            disabled={!isEditind}
            icon="image"
            label={
              <>
                Фото (до 3-х штук,{" "}
                <span className="text-light-error-red">необязательно</span>)
              </>
            }
            buttonText="Прикрепить фото"
            mode="image"
            onFilesSelect={handleFilesSelect}
            gap={"mr-3"}
          />
          {photos.length > 0 && (
            <div className="flex gap-2 overflow-x-auto pb-2 shrink-0">
              {photos.map((photo, index) => (
                <AttachedPhoto
                  key={`${photo.name}-${index}`}
                  file={photo}
                  onRemove={
                    isEditind
                      ? () => {
                          removePhoto(index);
                        }
                      : () => {}
                  }
                />
              ))}
            </div>
          )}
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
              // disabled={!isPasswordValid || !isPasswordMatch}
              onClick={handleSubmit}
              variant="btn-B-GreenDefault-lg"
              // className={classNames(showInfo && "border-2 border-light-error-red" )}
            >
              {isEditind ? "Сохранить изменения" : "Редактировать"}
            </Button>
            {isEditind && (
              <Button
                className="mt-1"
                onClick={handleSubmit}
                variant="btn-plain"
                // className={classNames(showInfo && "border-2 border-light-error-red" )}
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
        // cancelBtnText="Отмена"
        confirmBtnText="Ок"
        // onCancel={() => {
        //   setIsOpenResolveRequest(false);
        // }}
        isSingleBtn={true}
      />
    </div>
  );
};
