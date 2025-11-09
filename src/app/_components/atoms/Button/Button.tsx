import React, { MouseEventHandler } from "react";

type TProps = {
  type?: "button" | "submit";
  className?: string;
  children: React.ReactNode;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  fullWidth?: boolean;
  icon?: React.ReactElement;
};

export const Button: React.FC<TProps> = ({
  className,
  type = "button",
  children,
  onClick,
  fullWidth,
  icon,
}) => {
  return (
    <button
      onClick={onClick}
      type={type}
      className={`flex items-center px-6 py-3 rounded-lg hover:opacity-80 active:opacity-50 ${
        fullWidth ? "w-full" : "w-fit"
      } ${icon && "pr-8"} ${className}`}
    >
      {icon}
      <span>{children}</span>
    </button>
  );
};
