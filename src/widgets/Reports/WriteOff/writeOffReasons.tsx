// src/widgets/Reports/WriteOff/writeOffReasons.tsx
import type { ChipOption } from "~/shared/ui/ChipGroup";
import CalendarIcon from "~assets/icons/calendar-x.svg?react";
import BoxIcon from "~assets/icons//package-x.svg?react";
import BarcodeIcon from "~assets/icons/barcode.svg?react";
import BanIcon from "~assets/icons//circle-off.svg?react";

export interface WriteOffReasonOption extends ChipOption {
  id: number;
}

export const writeOffReasons: WriteOffReasonOption[] = [
  { id: 1, value: "Просрочка", label: "Просрочка", icon: <CalendarIcon /> },
  { id: 2, value: "Порча упаковки", label: "Порча упаковки", icon: <BoxIcon /> },
  { id: 3, value: "Немаркированный", label: "Немаркированный", icon: <BarcodeIcon /> },
  { id: 4, value: "Скоропорт/быт", label: "Скоропорт/быт", icon: <BanIcon /> },
];