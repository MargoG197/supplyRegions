import classNames from 'classnames';
import type { ReactNode } from 'react';

export type BadgeVariant = 
  | 'critical'  // Красный
  | 'unprocessed'   // Желтый 
  | 'in_work' //сиреневая
  | 'new'      // Синий
  | 'resolved'   // Зеленый
  | 'refused'
  | 'unreachedCalls'

export interface BadgeProps {
  /** Текст бейджа */
  label: ReactNode;
  /** Цветовое решение */
  variant: BadgeVariant;
  /** Размер (опционально) */
  size?: 's';
  className?: string;
  onClick?: () => void
  active?: boolean
}

const variantClasses: Record<BadgeVariant, string> = {
  critical: 'bg-light-red-primary text-light-gray-white',
  unprocessed: 'bg-light-yellow-primary text-light-text-warning-default',
  in_work: 'bg-light-violet-primary text-light-violet-secondary',
  new: 'bg-light-blue-primary border-light-blue-secondary text-light-blue-secondary-text', 
  resolved: 'bg-light-green-secondary text-light-green-secondary-text',
  unreachedCalls: 'bg-light-green-secondary text-light-green-secondary-text',
  refused: 'bg-light-green-secondary text-light-green-secondary-text',
};


const sizeClasses = {
  s: 'px-3 h-6 font-label-regular',
  // m: 'h-6 px-3 font-label-regular',
};

export const StatusBadge = ({ 
  label, 
  variant, 
  size = 's',
  className,
  onClick,
  active = true,
}: BadgeProps) => {
  return (
    <span
      className={classNames(
        'inline-flex w-fit items-center justify-center rounded-full whitespace-nowrap min-w-6',
        sizeClasses[size],
        variantClasses[variant],
        active ? "opacity-100" : "opacity-50",
        className
      )}
      onClick={onClick}
    >
      {label}
    </span>
  );
};