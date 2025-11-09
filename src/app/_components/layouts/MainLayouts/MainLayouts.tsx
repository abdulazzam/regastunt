import React from "react";
import { MainHeader } from "@/app/_components/organisms";

type TProps = {
  header?: React.ReactNode;
  direction?: "flex-row" | "flex-col";
  children?: React.ReactNode;
  bg?: string
};

export const MainLayouts: React.FC<TProps> = ({
  header,
  direction = "flex-row",
  children,
  bg
}) => {
  return (
    <section
      className={`min-h-screen flex justify-center items-center flex-col ${direction} ${bg}`}
    >
      {header}
      {children}
    </section>
  );
};
