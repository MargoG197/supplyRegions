// pages/Requests/RequestDetailPage.tsx
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/shared/ui/Button";
import { PATHS } from "@/paths";
import { mockRequests, REQUEST_STATUS_MAP } from "@/shared/types/constants";
import { BaseView } from "@/shared/ui/BaseView";
import { Card } from "@/shared/ui/Card";
import { Badge } from "@/shared/ui/Badge";
import SVGCopyButton from "@/shared/ui/SVGCopyButton/SVGCopyButton";
import { InfoBox } from "@/shared/ui/InfoBox";
import { maskEmail, maskPhone } from "@/shared/utils/helperFunctions";
import classNames from "classnames";
import { ConfirmModal } from "@/shared/ui/ConfirmModal";
import { useState } from "react";
import { BottomForm } from "@/shared/ui/BottomForm";
import BottomSheet from "@/shared/ui/Modal/BottomSheet";

export const RequestDetailPage = () => {
  const [isOpenResolveRequest, setIsOpenResolveRequest] = useState(false);
  const [isOpenRefuseRequest, setIsOpenRefuseRequest] = useState(false);
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const request = mockRequests.find((r) => r.num === id || r.id === id);

  const handleGoBack = () => {
    if (location.key === "default") {
      navigate(PATHS.REQUESTS, { replace: true });
    } else {
      navigate(-1);
    }
  };

  if (!request) {
    return (
      <div className="p-4 flex flex-col gap-4">
        <p>Заявка не найдена</p>
        <Button onClick={handleGoBack}>← Назад к списку</Button>
      </div>
    );
  }

  const badgeInfo = REQUEST_STATUS_MAP[request?.status];
  const handleSubmit = () => {
    if (request.status === "in_work") {
      setIsOpenResolveRequest((prev) => !prev);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-light-gray-1 dark:bg-light-gray-black">
      <BaseView
        title={"Заявка " + request.num}
        onOpenChange={() => handleGoBack()}
        showOnBack={true}
      >
        <div
          className={classNames(
            "flex flex-col gap-1 h-full w-full text-light-gray-5 overflow-auto",
            request.status === "in_work" ? "max-h-[81%]" : "max-h-[88%]",
          )}
        >
          <Card paddingTop="l" paddingBottom="l">
            <Badge label={badgeInfo.label} variant={badgeInfo.variant} />
            <p className=" font-caption-regular my-4">
              Заявка от {request.date}
            </p>
            <div className="flex flex-col gap-2 font-caption-regular mb-4">
              <p className="text-light-gray-black font-bodytext-regular tracking-normal">
                {request.name}
              </p>
              <p>{request.category}</p>
              <div className="flex items-center gap-2">
                <SVGCopyButton
                  stringForCopy={request.address}
                  title="Адрес скопирован"
                />
                {request.address}
              </div>
            </div>
            <InfoBox py="py-3">
              <div className="flex justify-between font-bodytext-regular px-1">
                <div className="flex flex-col gap-2">
                  <p>Всего заявок</p>
                  <p>Помощь получена, раз(а)</p>
                  <p>Последняя помощь</p>
                </div>
                <div className="flex flex-col justify-end items-end gap-2">
                  <p>4</p>
                  <p>3</p>
                  <p>{request.date}</p>
                </div>
              </div>
            </InfoBox>
          </Card>
          <Card
            paddingTop="l"
            paddingBottom="l"
            title="Контакты"
            titleFont="font-caption-regular"
            titleColor="secondary"
            titleGap="m"
          >
            <div className="flex flex-col gap-2 mt-0.5">
              <div className="flex justify-between items-center">
                <p>
                  {maskPhone(
                    request.phoneNumber,
                    request.status === "new" || request.status === "critical",
                  )}
                </p>{" "}
                <Button
                  onClick={() => {
                    window.location.href = `tel:${request.phoneNumber}`;
                  }}
                  variant="btn-S-WhiteDefault"
                  disabled={
                    request.status === "new" || request.status === "critical"
                  }
                >
                  Позвонить
                </Button>
              </div>
              <div className="flex justify-between items-center">
                <p>
                  {maskEmail(
                    request.email,
                    request.status === "new" || request.status === "critical",
                  )}
                </p>{" "}
                <Button
                  onClick={() => {
                    window.location.href = `mailto:${request.email}`;
                  }}
                  variant="btn-S-WhiteDefault"
                  disabled={
                    request.status === "new" || request.status === "critical"
                  }
                >
                  Написать
                </Button>
              </div>
            </div>
          </Card>
          <Card
            paddingTop="l"
            paddingBottom="l"
            title="Жизненная ситуация"
            titleFont="font-caption-regular"
            titleColor="secondary"
            titleGap="l"
          >
            <p className="font-bodytext-regular">{request.story}</p>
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
              // disabled={!isPasswordValid || !isPasswordMatch}
              onClick={handleSubmit}
              // variant="btn-B-GreenDefault-lg"
              // className={classNames(showInfo && "border-2 border-light-error-red" )}
            >
              {request.status === "new" || request.status === "critical"
                ? "Взять в работу"
                : request.status === "in_work"
                  ? "Выполнена"
                  : request.status === "resolved" && "Прикрепить к отчёту"}
            </Button>
            {request.status === "in_work" && (
              <div className="flex gap-2 w-full items-center justify-center mt-2">
                <Button
                  onClick={() => setIsOpenRefuseRequest(true)}
                  variant="btn-M-WhiteDefault"
                  className="text-light-error-red"
                >
                  Отказ
                </Button>
                <Button variant="btn-M-WhiteDefault">Недозвон</Button>
              </div>
            )}
          </div>
        </Card>
      </BaseView>
      <ConfirmModal
        isOpen={isOpenResolveRequest}
        onOpenChange={setIsOpenResolveRequest}
        onConfirm={() => {
          setIsOpenResolveRequest(false);
        }}
        title="Закрыть заявку как выполненную?"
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
          setIsOpenResolveRequest(false);
        }}
        isSingleBtn={false}
      />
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
          onSubmit={() => {}}
          onClose={() => setIsOpenRefuseRequest(false)}
        />
      </BottomSheet>
    </div>
  );
};
