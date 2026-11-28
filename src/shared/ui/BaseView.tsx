import { ReactNode } from 'react';
import { SubHeader } from './SubHeader'; 
import classNames from 'classnames';

interface BaseViewProps {
  title: ReactNode;
  children: ReactNode;
  onOpenChange: React.Dispatch<React.SetStateAction<boolean>>;
  marginAfterHeader?: boolean;
  showOnBack?: boolean;
}

export const BaseView = ({
  title,
  children,
  onOpenChange,
  marginAfterHeader = true,
  showOnBack,
}: BaseViewProps) => {
  return (
      <div className="w-full max-w-125 bg-light-gray-1 mx-auto dark:bg-light-gray-7-logo flex flex-col h-dvh max-h-dvh">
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
        </div>
  );
};