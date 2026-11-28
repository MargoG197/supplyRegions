import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
// import GreenTick from '@assets/icons/greenTick.svg?react';

interface IToastProps {
  message: string;
  duration?: number;
  onClose: () => void;
}

const Toast = ({ message, duration = 1500, onClose }: IToastProps) => {
  const [isVisible, setIsVisible] = useState(true);
  const [isExiting, setIsExiting] = useState(false);

 const portalContainer = document.getElementById('modal-portal');


    useEffect(() => {
    const timer = setTimeout(() => {
      setIsExiting(true);
      setTimeout(() => {
        setIsVisible(false);
        onClose();
      }, 400); 
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  if (!isVisible || !portalContainer) return null;


  const toastContent = (
    <div className="fixed w-full top-1.25 flex items-center justify-center">
      <div className={`flex items-center shadow-[0_8px_30px_rgba(0,0,0,0.25)] justify-start gap-3.5 w-89.5 min-w-89.5 h-12.75 bg-light-gray-white dark:bg-light-gray-6 py-4 px-4.5 rounded-xs transition-all duration-600 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${isExiting 
          ? 'opacity-0 scale-95' 
          : 'opacity-100 scale-100'
        }`}>
        {/* <GreenTick className="w-5 h-5 min-w-5 min-h-5" /> */}
        <span className="text-light-brand-green font-bodytext-regular">{message}</span>
      </div>
    </div>
  );

  return createPortal(toastContent, portalContainer);
};

export default Toast;
