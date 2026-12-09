import { ReactNode } from 'react';
import classNames from 'classnames';
import CloseIcon from '~assets/icons/close.svg?react';

const textSizeMap = {
  caption: 'font-caption-regular',
  label: 'font-label-regular',
} as const;

type InfoBoxVariant = 'warning' | 'error' | 'info';

// Карта стилей для разных вариантов
const variantStyles: Record<InfoBoxVariant, {
  bg: string;
  defaultFont: string;
  iconColor: string;
}> = {
  warning: {
    bg: 'bg-light-bg-warning-secondary-hover',
    defaultFont: 'text-light-text-warning-default',
    iconColor: 'text-light-text-warning-default',
  },
  error: {
    bg: 'bg-light-red-secondary', 
    defaultFont: 'text-light-error-red-secondary',
    iconColor: 'text-light-error-red-secondary',
  },
  info: {
    bg: 'bg-light-blue-info-bg', 
    defaultFont: 'light-blue-secondary-text', 
    iconColor: 'light-blue-secondary-text',
  }
};

interface InfoBoxProps {
  title?: string;
  children: ReactNode;
  className?: string;
  variant?: InfoBoxVariant;
  // Оставляем возможность переопределить цвет текста вручную
  fontColour?: 'text-light-text-warning-default' | 'text-light-gray-black' | 'text-light-error-red';
  textSize?: keyof typeof textSizeMap;
  onClose?: () => void;
  closeLabel?: string;
  px?: string;
  py?: string;
}

export const InfoBox = ({
  title,
  children,
  className,
  variant = 'warning', // По умолчанию всё остается как было (желтым)
  fontColour,
  textSize = 'caption',
  onClose,
  closeLabel = 'Закрыть',
  px = 'px-3',
  py = 'py-3.75',
}: InfoBoxProps) => {
  const styles = variantStyles[variant];
  
  // Если fontColour передан вручную — используем его, иначе берем дефолтный для варианта
  const finalTextColor = fontColour || styles.defaultFont;

  return (
    <div
      className={classNames(
        'shrink-0',
        styles.bg,
        'rounded-xs',
        finalTextColor,
        onClose && 'relative pr-10',
        px,
        py,
        className,
      )}
    >
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label={closeLabel}
          className={classNames(
            "absolute top-2.5 right-2 inline-flex items-center justify-center w-6 h-6 rounded-full hover:opacity-70 transition-opacity",
            styles.iconColor
          )}
        >
          <CloseIcon className="w-3 h-3 cursor-pointer" />
        </button>
      )}
      {title && <h2 className="font-headline-h2 pr-6">{title}</h2>}
      <div className={classNames(finalTextColor, textSizeMap[textSize])}>
        {children}
      </div>
    </div>
  );
};

// Экспортируем под старым именем для обратной совместимости, если нужно
export const YellowInfoBox = InfoBox;