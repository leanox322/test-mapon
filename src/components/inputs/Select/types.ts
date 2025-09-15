import { UnitDto } from "@/types/dto";

export interface SelectProps {
  options: UnitDto[];
  onChange: (option: UnitDto) => void;
  value?: string | number;
  className?: string;
  disabled?: boolean;
  required?: boolean;
  placeholder?: string;
}

export type UseSelectProps = Pick<SelectProps, "options" | "onChange">;
