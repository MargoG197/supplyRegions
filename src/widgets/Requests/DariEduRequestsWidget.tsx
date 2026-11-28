import { useMemo, useState } from "react";
import Arrow_left from "~assets/icons/chevron.left.svg?react";
import { StatusIcon } from "@/shared/ui/Form/StatusIcon";
import { BaseModal } from "@/shared/ui/BaseModal";
import { RequestStatusBaseCard } from "@/shared/ui/Form/RequestStatusBaseCard";
import {
  RequestItem,
} from "@/shared/types/constants";
import { Card } from "@/shared/ui/Card";
import { Button } from "@/shared/ui/Button";
import classNames from "classnames";
import { EmptyStateModal } from "@/shared/ui/EmptyStateModal";
import { Requests } from "./Requests";

export type RequestStatusForFilterBadges =
  | "critical"
  | "unprocessed"
  | "new"
  | "resolved"
  | "in_work"
  | "all"

// const ALL_STATUSES = Object.keys(REQUEST_STATUS_MAP) as RequestStatus[];

const mockRequests: RequestItem[] = [
  {
    id: "1",
    num: 'APP-26-0004',
    name: "Павел Гринёв",
    category: "Пострадавший в режиме ЧС",
    status: "resolved",
    date: "с 05.10.2026",
    isChecked: false,
  },
   {
    id: "2",
    num: 'APP-26-0002',
    name: "Виктор Сазонов",
    category: "Пенсионер",
    status: "resolved",
    date: "с 05.10.2026",
    isChecked: false,
  },
  {
    id: "3",
    num: 'APP-26-0003',
    name: "Ирина Соколова",
    category: "Многодетная семья",
    status: "critical",
    date: "с 05.08.2026",
    isChecked: false,
  },
  {
    id: "4",
    num: 'APP-26-0001',
    name: "Людмила Соколова",
    category: "Вынужденный переселенец",
    status: "critical",
    date: "с 05.08.2026",
    isChecked: false,
  },
  {
    id: "5",
    num: 'APP-26-0002',
    name: "Ольга Мельник",
    category: "Пенсионер",
    status: "critical",
    date: "с 11.10.2026",
    isChecked: false,
  },
  {
    id: "6",
    num: 'APP-26-0003',
    name: "Павел Гринёв",
    category: "Пострадавший в режиме ЧС",
    status: "in_work",
    date: "с 11.10.2026",
    isChecked: false,
  },
  {
    id: "7",
    num: 'APP-26-0005',
    name: "Ольга Мельник",
    category: "Малоимущая семья",
    status: "resolved",
    date: "01.10.2026",
    isChecked: false,
  },
  
  {
    id: "9",
    num: 'APP-26-0007',
    name: "Виктор Сазонов",
    category: "Пенсионер",
    status: "new",
    date: "с 11.10.2026",
    isChecked: false,
  },
  {
    id: "8",
    num: 'APP-26-0008',
    name: "Ольга Мельник",
    category: "Малоимущая семья",
    status: "resolved",
    date: "01.10.2026",
    isChecked: false,
  },
];

export const DariEduRequestsWidget = ({
  onSave,
}: {
  onSave: (card: RequestItem[]) => void;
}) => {
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [requests, setRequests] = useState<RequestItem[]>(mockRequests);
  const [isOpen, setIsOpen] = useState(false);
  const [isChecked, setIsChecked] = useState(false);

  const loading = false;

  const checkedRequests = useMemo(
    () => requests.filter((r) => r.isChecked),
    [requests],
  );

  const checkedIds = useMemo(
    () => checkedRequests.map((r) => r.id),
    [checkedRequests],
  );

  const isDirty = useMemo(() => {
    if (checkedIds.length !== savedIds.length) return true;
    const saved = new Set(savedIds);
    return checkedIds.some((id) => !saved.has(id));
  }, [checkedIds, savedIds]);

  const hasChecked = checkedRequests.length > 0;

  const handleSave = () => {
    onSave?.(checkedRequests);
    setSavedIds(checkedIds);
    setIsOpen(false);
    if (isChecked) setIsChecked(false);
  };

 

  const handleGoToRequests = () => {
    setIsOpen(true);
  };



  return (
    <>
      <div className="flex flex-col gap-2 items-start w-full">
        <label className="font-caption-regular text-light-gray-black dark:text-light-gray-white">
          Укажите заявки, полученные от ДариЕду
        </label>
        {checkedRequests.length > 0 &&
          checkedRequests.map((r) => <RequestStatusBaseCard card={r} />)}
        <button
          onClick={handleGoToRequests}
          className="btn-B-WhiteDefault flex justify-between items-center pl-3 pr-2.5"
        >
          {hasChecked ? "Изменить заявки" : "Выбрать заявки"}
          <Arrow_left
            role="button"
            className="dark:fill-light-gray-2 fill-light-gray-black cursor-pointer rotate-180"
          />
        </button>
        <div className="flex items-center gap-2">
          <StatusIcon
            disabled={hasChecked}
            checked={isChecked}
            onChange={(newValue) => {
              setIsChecked(newValue);
            }}
          />
          <span className={classNames(hasChecked && "text-light-gray-4")}>
            Нет заявок
          </span>
        </div>
      </div>
      {requests.length === 0 && !loading ? (
        <EmptyStateModal
          open={isOpen}
          onOpenChange={setIsOpen}
          title="Заявки"
          emptyTitle="Здесь будут заявки"
          onBack={() => setIsOpen(false)}
        />
      ) : (
        <BaseModal
          marginAfterHeader={false}
          title="Заявки"
          open={isOpen}
          onOpenChange={setIsOpen}
        >
            <Requests requests={requests} setRequests={setRequests} />
          <Card
            rounded="none"
            paddingTop="s"
            className="h-fit absolute bottom-0"
            paddingBottom="none"
            borderTop={true}
          >
            <div className="w-full flex flex-col justify-center">
              <Button
                disabled={!isDirty}
                onClick={handleSave}
                variant="btn-B-GreenDefault-lg"
              >
                Сохранить
              </Button>
            </div>
          </Card>
        </BaseModal>
      )}
    </>
  );
};
