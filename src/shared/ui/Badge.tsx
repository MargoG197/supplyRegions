// src/shared/ui/Badge.tsx
import classNames from 'classnames';
import type { ReactNode } from 'react';

export interface BadgeProps {
  /** Текст бейджа */
  label: ReactNode;
  /** Цвет фона (Tailwind класс) */
  bgColor?: string;
  /** Цвет текста (Tailwind класс) */
  labelColor?: string;
  /** Размер (пока только 's') */
  size?: 's';
  className?: string;
  onClick?: () => void;
  /** Активен ли (для управления прозрачностью) */
  active?: boolean;
}

const sizeClasses = {
  s: 'px-3 h-6 font-label-regular',
};

export const Badge = ({ 
  label, 
  bgColor = 'bg-light-gray-1',
  labelColor = 'text-light-gray-black',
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
        bgColor,
        labelColor,
        active ? "opacity-100" : "opacity-50",
        className
      )}
      onClick={onClick}
    >
      {label}
    </span>
  );
};