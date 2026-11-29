import { Button } from "@/shared/ui/Button";
import { useState } from "react";
import { BottomForm } from "@/shared/ui/BottomForm";
import BottomSheet from "@/shared/ui/Modal/BottomSheet";
import { RequestItem } from "@/shared/types/constants";
import { ConfirmModal } from "@/shared/ui/ConfirmModal";

export const RefuseRequestWidget = ({ request }: { request: RequestItem }) => {
  const [isOpenRefuseRequest, setIsOpenRefuseRequest] = useState(false);
  const [isRefuseOpen, setItRefuseOpen] = useState(false);
  console.log(request);

  return (
    <>
      <Button
        onClick={() => setIsOpenRefuseRequest(true)}
        variant="btn-M-WhiteDefault"
        className="text-light-error-red"
      >
        Отказ
      </Button>
      <BottomSheet
        isOpen={isOpenRefuseRequest}
        onClose={() => setIsOpenRefuseRequest(false)}
        showHandle={true}
        swipeToClose={true}
      >
        <BottomForm
          title="Зафиксировать отказ"
          subtitle="Укажите причину отказа"
          helperText="Информация будет передана сотрудникам Фонда"
          submitButtonText="Зафиксировать отказ"
          placeholder="Например, адрес заявителя находится вне зоны обслуживания. Организовать доставку по указанному адресу не можем"
          onSubmit={() => setItRefuseOpen(true)}
          onClose={() => setIsOpenRefuseRequest(false)}
        />
      </BottomSheet>
      <ConfirmModal
        isOpen={isRefuseOpen}
        onOpenChange={setItRefuseOpen}
        onConfirm={() => {
          setItRefuseOpen(false);
        }}
        title="Отказать в помощи?"
        subtitle={
          <div>
            <p>Действие нельзя отменить самостоятельно.</p>
            <p className="text-light-gray-4 pt-3">
              Переоткрывать заявки могут только сотрудники Фонда.
            </p>
          </div>
        }
        cancelBtnText="Отмена"
        confirmBtnText="Отказать"
        confirmBtnVariant="danger"
        onCancel={() => {
          setItRefuseOpen(false);
        }}
        isSingleBtn={false}
      />
    </>
  );
};
