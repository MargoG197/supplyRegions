// src/shared/ui/BottomSheetForm/BottomForm.tsx
import React, { useState } from 'react';
import classNames from 'classnames';
import { Button } from './Button';

interface BottomFormProps {
  /** Заголовок шторки */
  title: string;
  /** Подзаголовок или инструкция над полем (опционально) */
  subtitle?: string;
  /** Плейсхолдер для textarea */
  placeholder?: string;
  /** Текст под полем (опционально) */
  helperText?: string;
  /** Текст на кнопке */
  submitButtonText: string;
  /** Максимальное количество символов */
  maxLength?: number;
  /** Минимальное количество символов для активации кнопки */
  minLength?: number;
  /** Начальное значение */
  initialValue?: string;
  /** Колбэк при успешной отправке */
  onSubmit: (value: string) => Promise<void> | void;
  /** Колбэк при закрытии */
  onClose: () => void;
  /** Состояние загрузки */
  isLoading?: boolean;
}

export const BottomForm: React.FC<BottomFormProps> = ({
  title,
  subtitle,
  placeholder = 'Напишите здесь...',
  helperText,
  submitButtonText,
  maxLength = 200,
  minLength = 5,
  initialValue = '',
  onSubmit,
  isLoading = false,
}) => {
  const [value, setValue] = useState(initialValue);
  const [error, setError] = useState<string | null>(null);

  const isButtonActive = value.trim().length >= minLength && value.length <= maxLength;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isButtonActive || isLoading) return;

    try {
      setError(null);
      await onSubmit(value);
    } catch (err) {
      console.error(err);
      setError('Не удалось отправить данные. Попробуйте позже.');
    }
  };

  return (
    <div
      className="bg-light-gray-white w-full max-w-125 mx-auto px-4 pt-2 pb-5 flex flex-col animate-slide-up"
      onClick={(e) => e.stopPropagation()}
    >
      <h2 className="font-bodytext-m text-light-gray-black mb-4">{title}</h2>
      {subtitle && (
        <p className="font-caption-regular text-light-gray-5 ">{subtitle}</p>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col mt-1.75">
        <div className="relative w-full">
          <textarea
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder={placeholder}
            maxLength={maxLength}
            className={classNames(
              "w-full bg-light-gray-1 h-36 rounded-lg px-3 py-3.5 text-light-gray-black font-bodytext-regular ",
              "placeholder:text-light-gray-4 focus:outline-none focus:ring-2 focus:ring-light-brand-green/50",
              "resize-none",
            )}
          />
          <span
            className={classNames(
              "absolute bottom-2 right-3 font-caption-regular pointer-events-none select-none",
              value.length >= maxLength
                ? "text-light-error-red"
                : "text-light-gray-4",
            )}
          >
            {value.length}/{maxLength}
          </span>
        </div>

        <div className=" flex justify-between items-center text-light-gray-5 font-caption-regular">
          <span>{helperText}</span>
        </div>

        {error && (
          <p className="text-light-error-red font-caption-regular">{error}</p>
        )}

        <Button
          variant="btn-B-GreenDefault-lg"
          type="submit"
          disabled={!isButtonActive || isLoading}
          className='mt-3.5'
          // className={classNames(
          //   "w-full mt-4 rounded-lg font-bodytext-m transition-colors",
          //   isButtonActive && !isLoading
          //     ? "bg-light-brand-green text-white hover:bg-opacity-90"
          //     : "bg-light-gray-3 text-white cursor-not-allowed",
          // )}
        >
          {isLoading ? "Отправка..." : submitButtonText}
        </Button>
      </form>
    </div>
  );
};