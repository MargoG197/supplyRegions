import { useState } from 'react';
import copy from 'clipboard-copy';
import CopyIcon from '@/assets/icons/copy.svg?react'
import Toast from '../Toast/Toast';

interface ISVGCopyButton {
  stringForCopy: string;
  title?:string
};

const SVGCopyButton: React.FC<ISVGCopyButton> = ({ stringForCopy, title='Добавлено в буфер обмена' }) => {
  const [isTouchCopy, setIsTouchCopy] = useState(false);

  const handleCopyClick = () => {
    copy(stringForCopy)
    setIsTouchCopy(true);
  };
  

  return (
    <>
      <div role='button'
        onClick={(e) =>e.stopPropagation()}
      > <div className='cursor-pointer w-10 h-10 min-w-10 min-h-10 flex items-center justify-center bg-light-gray-1 dark:bg-light-gray-3 rounded-full'>
          <CopyIcon onClick={() => handleCopyClick()} className=' text-light-gray-black' />
        </div>
      </div>
      {isTouchCopy && 
        <Toast  message={title} onClose={()=>setIsTouchCopy(false)}/>
      }
    </>
  );
};

export default SVGCopyButton;