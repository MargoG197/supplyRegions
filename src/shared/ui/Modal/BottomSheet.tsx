import React, { useEffect, useState, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';

interface BottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  header?: React.ReactNode;
  closeOnClickOutside?: boolean;
  swipeToClose?: boolean;
  swipeThreshold?: number;
  showHandle?: boolean;
  maxWidth?: string;
}

export const BottomSheet: React.FC<BottomSheetProps> = ({
  isOpen,
  onClose,
  children,
  header,
  closeOnClickOutside = true,
  swipeToClose = true,
  swipeThreshold = 100,
  showHandle = true,
  maxWidth = '500px',
}) => {
  const [translateY, setTranslateY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const startYRef = useRef(0);
  const currentYRef = useRef(0);
  const contentRef = useRef<HTMLDivElement>(null);

  // Получаем контейнер напрямую. Никаких useEffect и setState.
  const container = typeof document !== 'undefined' 
    ? document.getElementById('modal-portal') 
    : null;

  const canStartSwipe = useCallback((target: HTMLElement): boolean => {
    if (
      target.tagName === 'INPUT' ||
      target.tagName === 'TEXTAREA' ||
      target.tagName === 'SELECT' ||
      target.closest('input') ||
      target.closest('textarea') ||
      target.closest('select') ||
      target.closest('[data-no-swipe="true"]')
    ) {
      return false;
    }
    if (contentRef.current?.contains(target) && contentRef.current.scrollTop > 0) {
      return false;
    }
    return true;
  }, []);

  const handleTouchStart = (e: React.TouchEvent) => {
    e.stopPropagation()
    if (!swipeToClose || !isOpen) return;
    const touch = e.touches[0];
    if (!touch) return;
    if (!canStartSwipe(e.target as HTMLElement)) return;
    startYRef.current = touch.clientY;
    setIsDragging(true);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (!swipeToClose || !isOpen || e.button !== 0) return;
    if (!canStartSwipe(e.target as HTMLElement)) return;
    e.preventDefault();
    startYRef.current = e.clientY;
    setIsDragging(true);
  };

  useEffect(() => {
    if (!isDragging) return;

    const onMove = (clientY: number) => {
      const delta = clientY - startYRef.current;
      if (delta > 0) {
        const resistance = delta > 150 ? 0.5 : 0.9;
        const value = delta * resistance;
        currentYRef.current = value;
        setTranslateY(value);
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (!touch) return;
      e.preventDefault();
      onMove(touch.clientY);
    };
    const onMouseMove = (e: MouseEvent) => onMove(e.clientY);

    const onEnd = () => {
      setIsDragging(false);
      const wasDragged = currentYRef.current > swipeThreshold;
      setTranslateY(0); // Всегда сбрасываем
      currentYRef.current = 0;
      if (wasDragged) {
        onClose();
      }
    };

    document.addEventListener('touchmove', onTouchMove, { passive: false });
    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('touchend', onEnd);
    document.addEventListener('mouseup', onEnd);

    return () => {
      document.removeEventListener('touchmove', onTouchMove);
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('touchend', onEnd);
      document.removeEventListener('mouseup', onEnd);
    };
  }, [isDragging, swipeThreshold, onClose]);

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (closeOnClickOutside && e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!container) return null;

  return createPortal(
    <div
      className="fixed inset-0 w-full flex items-end justify-center"
      style={{
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        opacity: isOpen ? 1 : 0,
        pointerEvents: isOpen ? 'auto' : 'none',
        transition: 'opacity 0.3s ease-out',
      }}
      onClick={handleOverlayClick}
    >
      <div
        className="w-full bg-white dark:bg-light-gray-7-logo rounded-t-xl flex flex-col"
        style={{
          maxWidth,
          maxHeight: '90vh',
          transform: isOpen ? `translateY(${translateY}px)` : 'translateY(100%)',
          transition: isDragging ? 'none' : 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          willChange: 'transform',
        }}
        onTouchStart={handleTouchStart}
        onMouseDown={handleMouseDown}
      >
        {showHandle && (
          <div
            className="flex justify-center py-2 shrink-0 cursor-grab active:cursor-grabbing"
            style={{ touchAction: 'none' }}
          >
            <div className="w-9 h-1 rounded-full bg-light-gray-2 dark:bg-light-gray-4" />
          </div>
        )}

        {header && <div className="px-4 pb-2">{header}</div>}

        <div
          ref={contentRef}
          className="overflow-y-auto flex-1"
          style={{ maxHeight: 'calc(90vh - 30px)' }}
          onClick={(e) => e.stopPropagation()}
        >
          {children}
        </div>
      </div>
    </div>,
    container
  );
};

export default BottomSheet;