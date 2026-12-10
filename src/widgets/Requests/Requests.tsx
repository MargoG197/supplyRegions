import { Dispatch, ReactNode, SetStateAction, useCallback, useMemo, useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom"; // <--- Добавили
import { RequestStatusForFilterBadges } from "./DariEduRequestsWidget";
import { RequestStatusBaseCard } from "@/shared/ui/Form/RequestStatusBaseCard";
import { RequestItem } from "@/shared/types/constants";
import { Chip } from "@/shared/ui/Chip";
import Filter from '@/assets/icons/filter.svg?react';
import { EmptyState } from "@/shared/ui/EmptyState";

const status: { value: RequestStatusForFilterBadges; label: string; icon?: ReactNode }[] = [
  { value: "all", label: "Все", icon: <Filter /> },
  { value: "critical", label: "Критические" },
  { value: "unprocessed", label: "Не обработанные" },
  { value: "in_work", label: "В работе" },
  { value: "new", label: "Новые" },
  { value: "resolved", label: "Выполненные" },
];

// Список всех возможных статусов для валидации
const validStatuses: RequestStatusForFilterBadges[] = [
  "all", "critical", "unprocessed", "in_work", "new", "resolved", "refused", "unreachedCalls"
];

interface RequestsProps {
  requests: RequestItem[];
  mode?: 'view' | 'select';
  setRequests?: Dispatch<SetStateAction<RequestItem[]>>;
  onCardClick?: (id: string) => void;
}

export const Requests = ({ 
  requests, 
  setRequests, 
  mode = 'select', 
  onCardClick 
}: RequestsProps) => {
  const [searchParams, setSearchParams] = useSearchParams();
  
  // Достаем статус из URL
  const statusParam = searchParams.get('status');

  // Инициализируем стейт: если в URL есть валидный статус — берем его, иначе 'all'
  const [selectedStatus, setSelectedStatus] = useState<RequestStatusForFilterBadges[]>(() => {
    if (statusParam) {
      const parsed = statusParam.split(',') as RequestStatusForFilterBadges[];
      // Фильтруем только те, что реально существуют, чтобы не сломать логику
      const valid = parsed.filter(s => validStatuses.includes(s));
      if (valid.length > 0) return valid;
    }
    return ['all'];
  });

  // Синхронизация, если URL изменился извне (например, через кнопку "Назад")
  useEffect(() => {
  const timer = setTimeout(() => {
    if (!statusParam) {
      setSelectedStatus(['all']);
    } else {
      const parsed = statusParam.split(',') as RequestStatusForFilterBadges[];
      const valid = parsed.filter(s => validStatuses.includes(s));
      if (valid.length > 0) {
        setSelectedStatus(valid);
      }
    }
  }, 0);

  return () => clearTimeout(timer);
}, [statusParam]);

  const visibleRequests = useMemo(() => {
    if (!selectedStatus || selectedStatus.includes('all')) return requests;
    return requests.filter((r) => selectedStatus.includes(r.status));
  }, [requests, selectedStatus]);

  const onRequestCardCheck = useCallback((id: string, checked: boolean) => {
    if (!setRequests) return;
    setRequests((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isChecked: checked } : item,
      ),
    );
  }, [setRequests]);

  const onRequestCardOpen = useCallback((id: string) => {
    if (onCardClick) {
      onCardClick(id);
    }
  }, [onCardClick]);

  const handleToggle = (optionValue: RequestStatusForFilterBadges) => {
    let newStatus: RequestStatusForFilterBadges[] = [];

    if (selectedStatus.includes(optionValue)) {
      newStatus = ["all"];
    } else if (optionValue === "refused" || optionValue === "resolved") {
      newStatus = ["resolved", "refused", "unreachedCalls"];
    } else {
      newStatus = [optionValue];
    }

    setSelectedStatus(newStatus);
    
    // Обновляем URL
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (newStatus.includes("all")) {
        next.delete("status");
      } else {
        next.set("status", newStatus.join(","));
      }
      return next;
    }, { replace: true }); // replace: true, чтобы не засорять историю браузера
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
          Найдено {visibleRequests.length} заявок
        </p>
      </div>
      
      <div className="flex rounded-xs flex-col justify-start items-start mb-13.5 overflow-y-auto gap-4 p-4 bg-light-gray-white">
        {visibleRequests.length === 0 ? (
          <EmptyState
            className="h-screen"
            title={requests.length === 0 ? "У вас пока нет заявок" : "Нет подходящих заявок"}
            subtitle={
              requests.length === 0
                ? "Когда вам назначат заявки на оказание помощи, они появятся в этом разделе."
                : "Попробуйте изменить параметры фильтрации или cбросить фильтры."
            }
            showButton={false} // Если это встроенный виджет, кнопка "Назад" может быть не нужна, но можно оставить true, если по клику должен быть сброс фильтров
          // bgColor="bg-transparent" // Можно переопределить фон, так как родитель уже белый
          />
        ) : (
          visibleRequests.map((r) => (
            <RequestStatusBaseCard
              key={r.id}
              card={r}
              onCheckChange={mode === 'select' ? onRequestCardCheck : undefined}
              onClick={mode === 'view' ? () => onRequestCardOpen(r.id) : undefined}
              className={mode === 'view' ? 'cursor-pointer' : ''}
            />
          ))
        )}
      </div>
    </div>
  );
};

