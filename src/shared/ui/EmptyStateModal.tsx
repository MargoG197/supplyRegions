import { BaseModal } from "@/shared/ui/BaseModal";
import { EmptyState } from "./EmptyState";
import { ReactNode } from "react";
import { Button, ButtonVariant } from "./Button";
import { Card } from "./Card";

interface EmptyStateModalProps {
  /** Открыта ли модалка */
  open: boolean;
  /** Колбэк открытия/закрытия (BaseModal-контракт) */
  onOpenChange: React.Dispatch<React.SetStateAction<boolean>>;
  /** Заголовок модалки (шапка) */
  title: ReactNode;
  subtitle?: ReactNode;
  /** Текст эмпти-состояния под иконкой */
  emptyTitle: string;
  /** Колбэк кнопки «Назад» — по умолчанию закрывает модалку */
  onBack?: () => void;
  marginAfterHeader?: boolean;
  showOnBack?: boolean;
  className?: string;
  showMainButton?: boolean;
  bgColor?: string;
    /** все что относится к нижней кнопке */
  showBottomButton?: boolean,
  buttonInfo?: ReactNode,
  buttonText?: ReactNode,
  buttonAction?: () => void,
  buttonDisabled?: boolean,
  buttonVariant?: ButtonVariant
   /** все что относится к нижней кнопке */
}

export const EmptyStateModal = ({
  open,
  onOpenChange,
  title,
  subtitle,
  emptyTitle,
  onBack,
  marginAfterHeader = false,
  showOnBack = true,
  className,
  showMainButton,
  bgColor,
  showBottomButton = false,
  buttonInfo,
  buttonText,
  buttonAction,
  buttonDisabled,
  buttonVariant,
}: EmptyStateModalProps) => {
  const handleBack = () => {
    onBack?.();
    onOpenChange?.(false);
  };

  return (
    <BaseModal
      title={title}
      open={open}
      onOpenChange={onOpenChange}
      marginAfterHeader={marginAfterHeader}
      showOnBack={showOnBack}
    >
      <EmptyState
        bgColor={bgColor}
        title={emptyTitle}
        onBack={handleBack}
        subtitle={subtitle}
        className={className}
        showButton={showMainButton}
      />
      { showBottomButton && <Card
        rounded="none"
        borderTop={true}
        paddingTop="s"
        className="h-fit absolute bottom-0"
        paddingBottom="l"
      >
        <div className="w-full flex flex-col justify-center">
          <Button
            // disabled={!isPasswordValid || !isEmailValid}
            onClick={buttonAction}
            disabled={buttonDisabled}
            variant={buttonVariant || "btn-B-GreenDefault-lg"}
            // className={classNames(
            //   showInfo && "border-2 border-light-error-red",
            // )}
            >
            {buttonText}
          </Button>{" "}
          <p>{buttonInfo}</p>
        </div>
      </Card>}
    </BaseModal>
  );
};
