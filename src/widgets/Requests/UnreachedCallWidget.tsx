import { formatDateInput } from "@/lib/formatDate";
import { RequestItem } from "@/shared/types/constants";
import { BaseView } from "@/shared/ui/BaseView";
import { Button } from "@/shared/ui/Button";
import { Card } from "@/shared/ui/Card";
import { ConfirmModal } from "@/shared/ui/ConfirmModal";
import { AttachedPhoto } from "@/shared/ui/Form/AttachedPhoto";
import { FormFileUpload } from "@/shared/ui/Form/FormFileUpload";
import { FormInput } from "@/shared/ui/Form/FormInput";
import { InfoBox } from "@/shared/ui/InfoBox";
import { Modal } from "@/shared/ui/Modal/Modal";
import { mergePhotos } from "@/shared/utils/helperFunctions";
import { useState } from "react";

export const UnreachedCallWidget = ({ request }: { request: RequestItem }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isOpenCloseRequest, setIsOpenCloseRequest] = useState(false)
  const [photos1, setPhotos1] = useState<File[]>([]);
  const [photos2, setPhotos2] = useState<File[]>([]);
  const [photos3, setPhotos3] = useState<File[]>([]);
  const [date1, setDate1] = useState("");
  const [date2, setDate2] = useState("");
  const [date3, setDate3] = useState("");

  console.log(request, request)
  // Дубли: первая — эталон, вторая/третья подсвечиваются
  const isDate2Duplicate =
    date2.trim() !== "" && date1.trim() !== "" && date2 === date1;
  const isDate3Duplicate =
    date3.trim() !== "" &&
    ((date1.trim() !== "" && date3 === date1) ||
      (date2.trim() !== "" && date3 === date2));
  const hasDuplicate = isDate2Duplicate || isDate3Duplicate;

  // Валидность формы для кнопки
  const isFormValid =
    date1.trim() !== "" &&
    date2.trim() !== "" &&
    date3.trim() !== "" &&
    photos1.length > 0 &&
    photos2.length > 0 &&
    photos3.length > 0 &&
    !hasDuplicate;

  const removePhoto1 = (index: number) => {
    setPhotos1((prev) => prev.filter((_, i) => i !== index));
  };
  const removePhoto2 = (index: number) => {
    setPhotos2((prev) => prev.filter((_, i) => i !== index));
  };
  const removePhoto3 = (index: number) => {
    setPhotos3((prev) => prev.filter((_, i) => i !== index));
  };
  const handleSubmit = () => {
    if (!isFormValid) return;
    setIsOpenCloseRequest(true);
  };

  const handleFilesSelect1 = (files: File[]) => {
    setPhotos1((prev) => mergePhotos(prev, files, 3));
  };
  const handleFilesSelect2 = (files: File[]) => {
    setPhotos2((prev) => mergePhotos(prev, files, 3));
  };
  const handleFilesSelect3 = (files: File[]) => {
    setPhotos3((prev) => mergePhotos(prev, files, 3));
  };
  return (
    <>
      <Button variant="btn-M-WhiteDefault" onClick={() => setIsOpen(true)}>
        Недозвон
      </Button>
      <Modal isOpen={isOpen} onOpenChange={setIsOpen}>
        <BaseView title="Недозвоны" onOpenChange={setIsOpen} showOnBack={true}>
          <div className="flex flex-col gap-1 h-full w-full overflow-auto max-h-[88%]">
            <Card paddingTop="l" paddingBottom="l">
              <InfoBox px="px-4">
                Звонить и писать можно не более 5 раз в день. Зафиксировать
                недозвоны нужно в течение 2 недель.
              </InfoBox>
              <div className="flex flex-col gap-4 mt-4">
                <p className="text-light-gray-5 font-caption-regular ">
                  Попытка 1
                </p>
                <FormInput
                  label="Дата"
                  mode="date"
                  hint="Корректный формат ДД.ММ.ГГГГ"
                  placeholder="ДД.ММ.ГГГГ"
                  value={date1}
                  onChange={(e) => setDate1(formatDateInput(e.target.value))}
                  inputMode="numeric"
                />
                <FormFileUpload
                  label={<>Скриншот (до 3-х штук)</>}
                  buttonText="Прикрепить скриншот"
                  mode="image"
                  icon="document"
                  onFilesSelect={handleFilesSelect1}
                  gap={"mr-4"}
                />
                {photos1.length > 0 && (
                  <div className="flex gap-2 flex-wrap">
                    {photos1.map((photo, index) => (
                      <AttachedPhoto
                        key={`${photo.name}-${index}`}
                        file={photo}
                        onRemove={() => removePhoto1(index)}
                      />
                    ))}
                  </div>
                )}
              </div>
            </Card>
            <Card paddingTop="xs" paddingBottom="l">
              <div className="flex flex-col gap-4 mt-4">
                <p className="text-light-gray-5 font-caption-regular">
                  Попытка 2
                </p>
                <FormInput
                  label="Дата"
                  mode="date"
                  externalError={isDate2Duplicate ? "Повтор даты" : null}
                  hint="Корректный формат ДД.ММ.ГГГГ"
                  placeholder="ДД.ММ.ГГГГ"
                  value={date2}
                  onChange={(e) => setDate2(formatDateInput(e.target.value))}
                  inputMode="numeric"
                />
                <FormFileUpload
                  label={<>Скриншот (до 3-х штук)</>}
                  buttonText="Прикрепить скриншот"
                  mode="image"
                  icon="document"
                  onFilesSelect={handleFilesSelect2}
                  gap={"mr-4"}
                  borderColor={
                    isDate2Duplicate
                      ? "border-light-error-red border-2"
                      : "border-light-brand-green"
                  }
                />
                {photos2.length > 0 && (
                  <div className="flex gap-2 flex-wrap">
                    {photos2.map((photo, index) => (
                      <AttachedPhoto
                        key={`${photo.name}-${index}`}
                        file={photo}
                        onRemove={() => removePhoto2(index)}
                      />
                    ))}
                  </div>
                )}
              </div>
            </Card>
            <Card paddingTop="xs" paddingBottom="l">
              <div className="flex flex-col gap-4 mt-4">
                <p className="text-light-gray-5 font-caption-regular">
                  Попытка 3
                </p>
                <FormInput
                  label="Дата"
                  mode="date"
                  externalError={isDate3Duplicate ? "Повтор даты" : null}
                  hint="Корректный формат ДД.ММ.ГГГГ"
                  placeholder="ДД.ММ.ГГГГ"
                  value={date3}
                  onChange={(e) => setDate3(formatDateInput(e.target.value))}
                  inputMode="numeric"
                />
                <FormFileUpload
                  label={<>Скриншот (до 3-х штук)</>}
                  buttonText="Прикрепить скриншот"
                  mode="image"
                  icon="document"
                  onFilesSelect={handleFilesSelect3}
                  gap={"mr-4"}
                  borderColor={
                    isDate3Duplicate
                      ? "border-light-error-red border-2"
                      : "border-light-brand-green"
                  }
                />
                {photos3.length > 0 && (
                  <div className="flex gap-2 flex-wrap">
                    {photos3.map((photo, index) => (
                      <AttachedPhoto
                        key={`${photo.name}-${index}`}
                        file={photo}
                        onRemove={() => removePhoto3(index)}
                      />
                    ))}
                  </div>
                )}
              </div>
            </Card>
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
                disabled={!isFormValid}
                onClick={handleSubmit}
                variant="btn-B-GreenDefault-lg"
              >
                Зафиксировать
              </Button>
            </div>
          </Card>
        </BaseView>
      </Modal>
      <ConfirmModal
        isOpen={isOpenCloseRequest}
        onOpenChange={setIsOpenCloseRequest}
        onConfirm={() => {
          setIsOpenCloseRequest(false);
        }}
        title="Закрыть заявку как недозвон?"
        subtitle={
          <div>
            <p>Действие нельзя отменить самостоятельно.</p>
            <p className="text-light-gray-4 pt-3">
              Переоткрывать заявки могут только сотрудники Фонда.
            </p>
          </div>
        }
        cancelBtnText="Отмена"
        confirmBtnText="Ок"
        onCancel={() => {
          setIsOpenCloseRequest(false);
        }}
        isSingleBtn={false}
      />
    </>
  );
};
