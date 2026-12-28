// src/widgets/Reports/WriteOff/WriteOff.tsx
import { ChipGroup } from "~/shared/ui/ChipGroup";
import { writeOffReasons } from "./writeOffReasons";

interface WriteOffProps {
  value: string[];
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