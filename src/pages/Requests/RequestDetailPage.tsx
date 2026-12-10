// pages/Requests/RequestDetailPage.tsx
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/shared/ui/Button";
import { PATHS } from "@/paths";
import { mockRequests, REQUEST_STATUS_MAP } from "@/shared/types/constants";
import { BaseView } from "@/shared/ui/BaseView";
import { Card } from "@/shared/ui/Card";
import { StatusBadge } from "@/shared/ui/StatusBadge";
import SVGCopyButton from "@/shared/ui/SVGCopyButton/SVGCopyButton";
import { InfoBox } from "@/shared/ui/InfoBox";
import { maskEmail, maskPhone } from "@/shared/utils/helperFunctions";
import classNames from "classnames";
import { ConfirmModal } from "@/shared/ui/ConfirmModal";
import { useState } from "react";
import { RefuseRequestWidget } from "../../widgets/Requests/RefuseRequestWidget";
import { UnreachedCallWidget } from "../../widgets/Requests/UnreachedCallWidget";
import { EmptyState } from "@/shared/ui/EmptyState";

export const RequestDetailPage = () => {
  const [isOpenResolveRequest, setIsOpenResolveRequest] = useState(false);
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const request = mockRequests.find((r) => r.num == id || r.id == id);

  const handleGoBack = () => {
    if (location.key === "default") {
      navigate(PATHS.REQUESTS, { replace: true });
    } else {
      navigate(-1);
    }
  };

  if (!request) {
    return <EmptyState title="Здесь будут детали заявки" onBack={handleGoBack} />;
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
            request.status === "in_work"
              ? "max-h-[81%]"
              : request.status === "refused" ||
                  request.status === "unreachedCalls"
                ? "max-h-[99%]"
                : "max-h-[88%]",
          )}
        >
          <Card paddingTop="l" paddingBottom="l">
            <StatusBadge label={badgeInfo.label} variant={badgeInfo.variant} />
            {request.status === "refused" && (
              <InfoBox variant="error" className="mt-4" px="px-4">
                В помощи отказано
              </InfoBox>
            )}
            {request.status === "unreachedCalls" && (
              <InfoBox className="mt-4" px="px-4">
                Заявка закрыта по недозвону
              </InfoBox>
            )}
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
                  <p>{request.status === "refused" ? "-" : request.date}</p>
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
          {request.status === "refused" && (
            <Card
              paddingTop="l"
              paddingBottom="l"
              title="Причина отказа"
              titleFont="font-caption-regular"
              titleGap="none"
            >
              <div className="flex flex-col gap-2 mt-0.5 font-bodytext-regular">
                {request.refusalReason && (
                  <div
                    className="flex h-36 px-3 py-3.75 mt-1
                 overflow-scroll rounded-xs
                bg-light-gray-1 items-start text-light-gray-4"
                  >
                    {request.refusalReason}
                  </div>
                )}
                <p className="text-light-gray-5 font-caption-regular -mt-px">
                  Информация передана сотрудникам Фонда
                </p>
              </div>
            </Card>
          )}
          {request.status === "unreachedCalls" && request.calls?.length && (
            <Card
              paddingTop="l"
              paddingBottom="l"
              titleGap="none"
              className="font-caption-regular"
            >
              <div className="flex w-full justify-between font-caption-regular">
                <p>Попытки дозвона</p>
                <p>{request.calls?.length} из 3</p>
              </div>

              <div className="flex w-full gap-2 mt-4">
                <div
                  className={classNames(
                    "w-[33%] h-2 border-light-brand-green border-2 rounded-2xl",
                    request.calls[0] && "bg-light-brand-green",
                  )}
                ></div>
                <div
                  className={classNames(
                    "w-[33%] h-2 border-light-brand-green border-2 rounded-2xl",
                    request.calls[1] && "bg-light-brand-green",
                  )}
                ></div>
                <div
                  className={classNames(
                    "w-[33%] h-2 border-light-brand-green border-2 rounded-2xl",
                    request.calls[2] && "bg-light-brand-green",
                  )}
                ></div>
              </div>
              <div className="flex flex-col gap-2 mt-1.75 mb-4">
                {request.calls[0] && (
                  <div className="flex w-full justify-between">
                    <p>Первая попытка</p>
                    <p className="text-light-gray-black">{request.calls[0]}</p>
                  </div>
                )}
                {request.calls[1] && (
                  <div className="flex w-full justify-between">
                    <p>Вторая попытка</p>
                    <p className="text-light-gray-black">{request.calls[1]}</p>
                  </div>
                )}
                {request.calls[2] && (
                  <div className="flex w-full justify-between">
                    <p>Третья попытка</p>
                    <p className="text-light-gray-black">{request.calls[2]}</p>
                  </div>
                )}
              </div>
              <div
                className="flex h-17.5 px-4 py-3.75
                 overflow-scroll rounded-xs font-caption-regular
                bg-light-gray-1 items-start text-light-gray-black tracking-normal"
              >
                Переоткрывать заявки могут только
                <br /> сотрудники Фонда.
              </div>
            </Card>
          )}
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

        {request.status !== "refused" &&
          request.status !== "unreachedCalls" && (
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
                  {request.status === "new" || request.status === "critical"
                    ? "Взять в работу"
                    : request.status === "in_work"
                      ? "Выполнена"
                      : request.status === "resolved" && "Прикрепить к отчёту"}
                </Button>
                {request.status === "in_work" && (
                  <div className="flex gap-2 w-full items-center justify-center mt-2">
                    <RefuseRequestWidget request={request} />
                    <UnreachedCallWidget request={request} />
                  </div>
                )}
              </div>
            </Card>
          )}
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
    </div>
  );
};
