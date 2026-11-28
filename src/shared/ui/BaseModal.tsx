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
    <Modal isOpen={open} onOpenChange={onOpenChange}>\
      <BaseView title={title}
        children={children}
        onOpenChange={onOpenChange}
        marginAfterHeader={marginAfterHeader}
        showOnBack={showOnBack} />
      {/* <div className="w-full max-w-125 bg-light-gray-1 mx-auto dark:bg-light-gray-7-logo flex flex-col h-dvh max-h-dvh">
        <div className="shrink-0 w-full">
          <SubHeader 
            title={title} 
            onClose={() => onOpenChange?.(false)} 
            showOnBack={showOnBack}
          />
        </div>
        
        <div  className={classNames("flex flex-col overflow-y-auto flex-1 min-h-0", marginAfterHeader && 'mt-1')} >
          {children}
        </div>
        </div> */}
    </Modal>
  );
};