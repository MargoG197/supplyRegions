import classNames from "classnames";
import EmptyIcon from "~assets/icons/bread_logo.svg?react";
import { Button } from "@/shared/ui/Button";
import { ReactNode } from "react";

interface EmptyStateProps {
  /** Текст под иконкой */
  title?: ReactNode;
  /** Колбэк при клике на кнопку (обычно закрытие модалки/возврат) */
  subtitle?: ReactNode;
  onBack?: () => void;
  className?: string;
  showButton?: boolean
  bgColor?: string
}

export const EmptyState = ({
  title = "Здесь будут заявки",
  subtitle,
  onBack,
  className,
  showButton = true,
  bgColor = 'bg-light-gray-white', 
}: EmptyStateProps) => {
  return (
    <div
      className={classNames(
        "w-full h-full flex flex-col items-center gap-4.5 px-4 ",
        bgColor,
        className,
      )}
    >
      <div className="flex flex-col mt-[60%] items-center text-center">
        <EmptyIcon
          aria-hidden="true"
          className=" text-light-gray-black dark:text-light-gray-white"
        />
        <h2 className="font-headline-h2 pt-1 text-light-gray-black dark:text-light-gray-white">
          {title}
        </h2>
        { subtitle && <p className="font-label-regular text-light-gray-5 mt-1.5 px-4">{ subtitle }</p>}
      </div>

      {showButton && <Button
        variant="btn-S-GreenDefault"
        onClick={onBack}
        className="w-full max-w-39.75"
      >
        Назад
      </Button> }
    </div>
  );
};