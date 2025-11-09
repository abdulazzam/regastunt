import React from "react";

type TProps = {
  children: React.ReactNode;
  direction?: "horizontal" | "vertical";
  className?: string;
};

export const Flexbox: React.FC<TProps> = ({
  children,
  direction = "horizontal",
  className,
}) => {
  return (
    <div
      className={`flex ${
        direction !== "horizontal" ? "flex-col" : null
      } ${className}`}
    >
      {children}
    </div>
  );
};
