import { ReactNode } from 'react';
import { Modal } from './Modal/Modal';
import { BaseView } from './BaseView';

interface BaseModalProps {
  title: ReactNode;
  children: ReactNode;
  open: boolean;
  onOpenChange: React.Dispatch<React.SetStateAction<boolean>>;
  marginAfterHeader?: boolean;
  showOnBack?: boolean;
}

export const BaseModal = ({
  title,
  children,
  open,
  onOpenChange,
  marginAfterHeader = true,
  showOnBack,
}: BaseModalProps) => {
  return (
    <Modal isOpen={open} onOpenChange={onOpenChange}>
      <BaseView title={title}
        children={children}
        onOpenChange={onOpenChange}
        marginAfterHeader={marginAfterHeader}
        showOnBack={showOnBack} />
    </Modal>
  );
};