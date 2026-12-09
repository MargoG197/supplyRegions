import { ReactNode } from 'react';
import Arrow_left from '~assets/icons/chevron.left.svg?react';

interface SubHeaderProps {
  title: ReactNode;
  onClose: (isClosed: boolean) => void;
  showOnBack?: boolean
}

export const SubHeader = ({ title, onClose, showOnBack = true }: SubHeaderProps) => {
  return (
    <div className="relative bg-light-gray-white h-14.5 flex items-center pt-2.5 gap-13.5 px-4 min-h-15 text-light-gray-black dark:bg-light-gray-7-logo w-full">
      {showOnBack && <Arrow_left
        role="button"
        className="dark:fill-light-gray-2 fill-light-gray-black cursor-pointer "
        onClick={() => onClose(false)}
      />} 
      
      {/* Заголовок. 
          absolute + inset-0 + flex justify-center items-center 
          делает так, что текст всегда строго по центру экрана, 
          независимо от ширины стрелки слева. 
          pointer-events-none нужен, чтобы можно было кликать сквозь текст. */}
      <div className="absolute inset-x-0 flex items-center justify-center pointer-events-none font-bodytext-regular text-light-gray-black dark:text-light-gray-1">
        <h2 className='max-w-[70%] line-clamp-2 text-center'>{title}</h2>
      </div>
    </div>
  );
};