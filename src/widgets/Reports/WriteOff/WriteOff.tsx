import { ChipGroup, ChipOption } from "~/shared/ui/ChipGroup";
import CalendarIcon from "~assets/icons/calendar-x.svg?react";
import BoxIcon from "~assets/icons//package-x.svg?react";
import BarcodeIcon from "~assets/icons/barcode.svg?react";
import BanIcon from "~assets/icons//circle-off.svg?react";

// value = label, потому что в отчёте reasons хранятся лейблами
const writeOffReasons: ChipOption[] = [
  { value: "Просрочка", label: "Просрочка", icon: <CalendarIcon /> },
  { value: "Порча упаковки", label: "Порча упаковки", icon: <BoxIcon /> },
  { value: "Немаркированный", label: "Немаркированный", icon: <BarcodeIcon /> },
  { value: "Скоропорт/быт", label: "Скоропорт/быт", icon: <BanIcon /> },
];

interface WriteOffProps {
  /** Выбранные причины (массив value = лейблов). */
  value: string[];
  /** Колбэк при изменении выбора. */
  onChange: (value: string[]) => void;
  disabled?: boolean;
}

export const WriteOff = ({
  value,
  onChange,
  disabled = false,
}: WriteOffProps) => {
  return (
    <ChipGroup
      label="Причина списания"
      options={writeOffReasons}
      value={value}
      onChange={disabled ? undefined : onChange}
      multiple={true}
    />
  );
};
