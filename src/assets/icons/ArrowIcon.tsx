import { FC } from "react";

import { IconProps } from "@/types";

const ArrowIcon: FC<IconProps> = ({
  width = "10",
  height = "5",
  fill = "currentColor",
}) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 10 5"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M0 0L5 5L10 0H0Z"
        fill={fill}
      />
    </svg>
  );
};

export default ArrowIcon;
