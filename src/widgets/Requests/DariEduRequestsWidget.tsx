import { useMemo, useState } from "react";
import Arrow_left from "~assets/icons/chevron.left.svg?react";
import { StatusIcon } from "@/shared/ui/Form/StatusIcon";
import { BaseModal } from "@/shared/ui/BaseModal";
import { RequestStatusBaseCard } from "@/shared/ui/Form/RequestStatusBaseCard";
import {
  mockRequests,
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
  | "refused"
  | "unreachedCalls";

export const DariEduRequestsWidget = ({
  onSave,
  disabled = false,
  initialRequests,
  availableRequests = mockRequests,
}: {
  onSave: (card: RequestItem[]) => void;
  disabled?: boolean;
  /** Уже прикреплённые к отчёту заявки. */
  initialRequests?: RequestItem[];
  /** Полный список для окна выбора. Сейчас моки, потом стор. */
  availableRequests?: RequestItem[];
}) => {
  const attachedIds = useMemo(
    () => initialRequests?.map((r) => r.id) ?? [],
    [initialRequests],
  );

  // «сохранено» = прикреплённые к отчёту
  const [savedIds, setSavedIds] = useState<string[]>(() => attachedIds);

  // список для модалки: полный availableRequests, но прикреплённые помечены isChecked
  const [requests, setRequests] = useState<RequestItem[]>(() => {
    const attached = new Set(attachedIds);
    return availableRequests.map((r) => ({
      ...r,
      isChecked: attached.has(r.id),
    }));
  });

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
    if (disabled) return;
    onSave?.(checkedRequests);
    setSavedIds(checkedIds);
    setIsOpen(false);
    if (isChecked) setIsChecked(false);
  };

  const handleGoToRequests = () => {
    if (disabled) return;
    setIsOpen(true);
  };

  return (
    <>
      <div className="flex flex-col gap-2 items-start w-full">
        <label className="font-caption-regular text-light-gray-black dark:text-light-gray-white">
          Укажите заявки, полученные от ДариЕду
        </label>
        {checkedRequests.length > 0 &&
          checkedRequests.map((r) => <RequestStatusBaseCard card={r} key={r.id+'card'} />)}
        <button
          onClick={handleGoToRequests}
          disabled={disabled}
          className="btn-B-WhiteDefault flex justify-between items-center pl-3 pr-2.5"
        >
          {hasChecked ? "Изменить заявки" : "Выбрать заявки"}
          <Arrow_left
            role="button"
            className={classNames("dark:fill-light-gray-2 fill-light-gray-black cursor-pointer rotate-180", disabled && "text-light-gray-4")}
          />
        </button>
        <div className="flex items-center gap-2">
          <StatusIcon
            disabled={hasChecked || disabled}
            checked={isChecked}
            onChange={(newValue) => {
              if (disabled) return;
              setIsChecked(newValue);
            }}
          />
          <span className={classNames("font-bodytext-regular ", (hasChecked || disabled) && "text-light-gray-4")}>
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
                disabled={disabled || !isDirty}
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