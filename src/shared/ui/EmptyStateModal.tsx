import { BaseModal } from "@/shared/ui/BaseModal";
import { EmptyState } from "./EmptyState";
import { ReactNode } from "react";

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
  showButton?: boolean;
  bgColor?: string;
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
  showButton,
  bgColor,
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
      <EmptyState bgColor={bgColor} title={emptyTitle} onBack={handleBack} subtitle={subtitle} className={className} showButton={showButton} />
    </BaseModal>
  );
};