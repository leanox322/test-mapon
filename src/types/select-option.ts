import { ISO8601 } from "@/types/dto";

export interface SelectOption {
  id: number;
  label: string;
  value: string | number;
  from: ISO8601;
}
