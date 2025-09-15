import cn from "clsx";
import { FC } from "react";

import { ButtonProps } from "./types";

const Button: FC<ButtonProps> = ({
  onClick,
  type = "button",
  disabled,
  className,
  label,
}) => {
  return (
    <button
      className={cn("btn", className)}
      disabled={disabled}
      onClick={onClick}
      type={type}
    >
      {label}
    </button>
  );
};

export default Button;
