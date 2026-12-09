import { ReactNode } from "react";
import { Chip } from "./Chip";

export interface ChipOption {
  value: string;
  label: string;
  icon?: ReactNode; // Иконка (передается как React-компонент)
}

interface ChipGroupProps {
  options: ChipOption[];
  /** Выбранные значения (массив строк) */
  value: string[];
  /** Колбэк при изменении выбора */
  onChange?: (value: string[]) => void;
  /** Можно ли выбрать несколько (по умолчанию true) */
  multiple?: boolean;
  /** Заголовок над группой */
  label?: string;
}

export const ChipGroup = ({
  options,
  value,
  onChange,
  multiple = true,
  label,
}: ChipGroupProps) => {
  const handleToggle = (optionValue: string) => {
    if (multiple) {
      // Если мультивыбор: добавляем или убираем из массива
      const newValue = value.includes(optionValue)
        ? value.filter((v) => v !== optionValue)
        : [...value, optionValue];
      onChange?.(newValue);
    } else {
      // Если одиночный выбор: заменяем значение
      onChange?.([optionValue]);
    }
  };

  return (
    <div className="flex flex-col gap-1.5 items-start">
      {label && (
        <label className="font-caption-regular font-medium text-light-gray-black dark:text-light-gray-1">
          {label}
        </label>
      )}

      <div className="flex flex-wrap gap-3">
        {options.map((option) => {
          const isSelected = value.includes(option.value);

          return (
            <Chip
              key={option.value}
              label={option.label}
              // icon={option.icon}
              selected={isSelected}
              onClick={() => handleToggle(option.value)}
            />
          );
        })}
      </div>
    </div>
  );
};
