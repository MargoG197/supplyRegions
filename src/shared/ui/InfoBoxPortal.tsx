import { ReactNode } from "react";
import { createPortal } from "react-dom";
import classNames from "classnames";
import CloseIcon from "~assets/icons/close.svg?react";

const textSizeMap = {
  caption: "font-caption-regular",
  label: "font-label-regular",
} as const;

type InfoBoxVariant = "green" | "red" | "blue";

// Карта стилей для разных цветовых вариантов
const variantStyles: Record<
  InfoBoxVariant,
  {
    bg: string;
    defaultFont: string;
  }
> = {
  green: {
    bg: "bg-light-green-secondary",
    defaultFont: "text-light-green-secondary-text",
  },
  red: {
    bg: "bg-light-red-secondary",
    defaultFont: "text-light-error-red-secondary",
  },
  blue: {
    bg: "bg-light-blue-info-bg",
    defaultFont: "light-blue-secondary-text",
  },
};

interface InfoBoxPortalProps {
  title?: string;
  subtitle?: string;
  /** Текст подчёркнутой ссылки-действия, например "Установить" / "Обновить" / "К заявке" */
  actionLabel?: string;
  onAction?: () => void;
  onClose?: () => void;
  closeLabel?: string;
  variant?: InfoBoxVariant;
  /** Ручное переопределение цвета текста */
  fontColour?:
    | "text-light-text-warning-default"
    | "text-light-gray-black"
    | "text-light-error-red";
  textSize?: keyof typeof textSizeMap;
  className?: string;
  px?: string;
  py?: string;
  /** Позволяет передать произвольный контент между subtitle и action, если нужно */
  children?: ReactNode;
}

export const InfoBoxPortal = ({
  title,
  subtitle,
  actionLabel,
  onAction,
  onClose,
  closeLabel = "Закрыть",
  variant = "green",
  fontColour,
  textSize = "caption",
  className,
  px = "px-4",
  py = "py-3.75",
  children,
}: InfoBoxPortalProps) => {
  const container = document.getElementById("modal-portal");

  if (!container) return null;

  const styles = variantStyles[variant];
  const finalTextColor = fontColour || styles.defaultFont;

  return createPortal(
    <div id="modal-portal" className="fixed w-full top-0 left-0 right-0 z-50" >
      <div
      className={classNames(
        "shrink-0 z-50 w-full max-w-(--app-width)",
        "pointer-events-auto",
        styles.bg,
        finalTextColor,
        onClose && "relative pr-10",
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
            "absolute top-3.5 right-3.75 inline-flex items-center justify-center w-4 h-4 rounded-full",
            styles.defaultFont,
          )}
        >
          <CloseIcon className="w-2.5 h-2.5 shrink-0 cursor-pointer" />
        </button>
      )}

      <div className={classNames(finalTextColor, textSizeMap[textSize])}>
        {title && <div className="font-bodytext-regular ">{title}</div>}
        {subtitle && <div className="font-caption-regular">{subtitle}</div>}
        {children}
        {actionLabel && (
          <button
            type="button"
            onClick={onAction}
            className={classNames(
              "mt-1 font-bodytext-m inline-block underline underline-offset-2 hover:opacity-70 transition-opacity text-left",
              finalTextColor,
            )}
          >
            {actionLabel}
          </button>
        )}
        </div>
      </div>
    </div>,
    container,
  );
};
