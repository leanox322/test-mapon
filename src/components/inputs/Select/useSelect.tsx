import { UseSelectProps } from "./types";

export const useSelect = ({ options, onChange }: UseSelectProps) => {
  const handleSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selected = options.find(
      (opt) => String(opt.unit_id) === e.target.value
    );

    if (selected) onChange(selected);
  };

  return {
    handleSelect,
  };
};
