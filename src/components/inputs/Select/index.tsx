"use client";

import { FC } from "react";
import cn from "clsx";
import { SelectProps } from "./types";
import { ArrowIcon } from "@/assets/icons";
import { useSelect } from "./useSelect";

const Select: FC<SelectProps> = ({
  options = [],
  value = "",
  onChange,
  className,
  disabled = false,
  required = false,
  placeholder = "Select vehicle",
}) => {
  const { handleSelect } = useSelect({
    options,
    onChange,
  });

  return (
    <div className={cn("relative", className)}>
      <select
        value={value}
        required={required}
        disabled={disabled}
        onChange={handleSelect}
        className={cn(
          "w-full py-1.5 px-2.5 pr-8",
          "border border-secondary-gray rounded-sm",
          "bg-white text-black",
          "appearance-none",
          "disabled:cursor-not-allowed disabled:opacity-50"
        )}
      >
        <option value="" disabled>
          {placeholder}
        </option>

        {options.map((option) => (
          <option key={option.unit_id} value={String(option.unit_id)}>
            {option.label}
          </option>
        ))}
      </select>

      <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-smoke">
        <ArrowIcon />
      </span>
    </div>
  );
};

export default Select;
