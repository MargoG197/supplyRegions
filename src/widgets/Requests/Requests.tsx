import { Dispatch, ReactNode, SetStateAction, useCallback, useMemo, useState } from "react";
import { RequestStatusForFilterBadges } from "./DariEduRequestsWidget";
import { RequestStatusBaseCard } from "@/shared/ui/Form/RequestStatusBaseCard";
import { RequestItem } from "@/shared/types/constants";
import { Chip } from "@/shared/ui/Chip";
import Filter from '@/assets/icons/filter.svg?react'

const status: { value: RequestStatusForFilterBadges; label: string; icon?:ReactNode }[] = [
  { value: "all", label: "Все", icon: <Filter /> },
  { value: "critical", label: "Критические" },
  { value: "unprocessed", label: "Не обработанные" },
  { value: "in_work", label: "В работе" },
  { value: "new", label: "Новые" },
  { value: "resolved", label: "Выполненные" },
];

interface RequestsProps {
  requests: RequestItem[];
  /** Режим работы: просмотр (клик открывает) или выбор (клик выбирает) */
  mode?: 'view' | 'select';
  /** Колбэк для режима 'select' (выбор карточки) */
  setRequests?: Dispatch<SetStateAction<RequestItem[]>>;
  /** Колбэк для режима 'view' (клик по карточке для открытия) */
  onCardClick?: (id: string) => void;
}

export const Requests = ({ 
  requests, 
  setRequests, 
  mode = 'select', 
  onCardClick 
}: RequestsProps) => {
  const [selectedStatus, setSelectedStatus] = useState<RequestStatusForFilterBadges[]>(['all']);
  
  const visibleRequests = useMemo(() => {
    if (!selectedStatus || selectedStatus.includes('all') ) return requests;
    return requests.filter((r) => selectedStatus.includes(r.status));
  }, [requests, selectedStatus]);

  // Обработчик для режима выбора (select)
  const onRequestCardCheck = useCallback((id: string, checked: boolean) => {
    if (!setRequests) return;
    setRequests((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isChecked: checked } : item,
      ),
    );
  }, [setRequests]);

  // Обработчик для режима просмотра (view)
  const onRequestCardOpen = useCallback((id: string) => {
    if (onCardClick) {
      onCardClick(id);
    }
  }, [onCardClick]);

  const handleToggle = (optionValue: RequestStatusForFilterBadges) => {
    if (selectedStatus.includes(optionValue)) setSelectedStatus(["all"]);
    else if (optionValue ===  "refused" || optionValue === "resolved" ) setSelectedStatus(["resolved", "refused", "unreachedCalls" ]);
    else setSelectedStatus([optionValue]);
  };

  return (
    <div className="w-full h-full mx-auto flex flex-col justify-start bg-light-gray-1">
      <div className="flex flex-col gap-2 justify-start w-full items-start pt-2 pl-4 mb-1 h-fit pb-1 bg-light-gray-white">
        <div className="flex flex-wrap gap-2 h-fit justify-start items-center w-full">
          <div className="flex flex-wrap gap-2">
            {status.map((option) => {
              const isSelected = selectedStatus.includes(option.value);
              return (
                <Chip
                  key={option.value}
                  label={option.label}
                  selectedBackground='bg-light-brand-green'
                  icon={option?.icon}
                  selected={isSelected}
                  onClick={() => handleToggle(option.value)}
                />
              );
            })}
          </div>
        </div>
        <p className="font-caption-regular mt-1">
          Найдено {requests.length} заявок
        </p>
      </div>
      
      <div className="flex rounded-xs  flex-col justify-start items-start max-h-[77%] overflow-y-auto gap-4 p-4 mb-1 bg-light-gray-white">
        {visibleRequests.map((r) => (
          <RequestStatusBaseCard
            key={r.id}
            card={r}
            // Если режим 'select', передаем onCheckChange.
            // Если 'view', передаем onCardClick (как onCheckChange с игнорированием checked).
            // Но лучше добавить отдельный проп onCardClick в саму карточку, чтобы не путать логику.
            onCheckChange={mode === 'select' ? onRequestCardCheck : undefined}
            onClick={mode === 'view' ? () => onRequestCardOpen(r.id) : undefined}
            className={mode === 'view' ? 'cursor-pointer' : ''}
          />
        ))}
      </div>
    </div>
  );
};