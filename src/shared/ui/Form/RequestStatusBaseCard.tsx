import classNames from 'classnames';
import { StatusIcon } from './StatusIcon';
import { StatusBadge } from '../StatusBadge';
import { REQUEST_STATUS_MAP, RequestItem } from '@/shared/types/constants';
import { memo } from 'react';

interface RequestStatusBaseCardProps {
  card: RequestItem;
  /** Колбэк при клике на чекбокс (режим выбора) */
  onCheckChange?: (id: string, checked: boolean) => void;
  /** Колбэк при клике на карточку (режим просмотра) */
  onClick?: (id: string) => void;
  className?: string;
}

export const RequestStatusBaseCard = memo(({
  card,
  onCheckChange,
  onClick,
  className,
}: RequestStatusBaseCardProps) => {
  const badgeInfo = REQUEST_STATUS_MAP[card.status];

  const handleCardClick = () => {
    // Если есть колбэк для клика по карточке — вызываем его
    if (onClick) {
      onClick(card.id);
    } 
    // Иначе, если есть колбэк для чекбокса — переключаем его
    else if (onCheckChange) {
      onCheckChange(card.id, !card.isChecked);
    }
  };

  return (
    <div
      onClick={handleCardClick}
      className={classNames(
        'w-full flex items-start justify-between px-3 py-3.75 rounded-xs bg-light-gray-1 dark:bg-light-gray-6 text-left transition-colors',
        (onClick || onCheckChange) && 'hover:bg-light-gray-2 dark:hover:bg-light-gray-5 cursor-pointer',
        className,
      )}
    >
      {/* Чекбокс отображается только если есть onCheckChange (режим выбора) */}
      {onCheckChange && (
        <div className="shrink-0 ml-1 mr-3 mt-1" onClick={(e) => e.stopPropagation()}>
          <StatusIcon
            checked={card.isChecked} 
            onChange={(val) => onCheckChange(card.id, val)} 
          />
        </div>
      )}

      <div className="flex flex-col grow min-w-0 max-w-[82%]">
        <span className="font-bodytext-m text-light-gray-black dark:text-light-gray-white">
          {card.name}
        </span>
        <span className="font-caption-regular text-light-gray-5 dark:text-light-gray-4">
          {card.category}
        </span>
        <StatusBadge className='mt-2'  label={badgeInfo.label} variant={badgeInfo.variant} />
      </div>

      <div className="shrink-0 flex flex-col text-end justify-between items-end h-full gap-1.25">
        <span className="font-bodytext-regular tracking-normal font-medium text-light-gray-5 dark:text-light-gray-4">
          {card.num}
        </span>
        <span className="font-caption-regular font-medium text-light-gray-5 dark:text-light-gray-4">
          {card.status !== "resolved" && card.status !== "unreachedCalls" && card.status !== "refused" && 'с'} {card.date}
        </span>
      </div>
    </div>
  );
});