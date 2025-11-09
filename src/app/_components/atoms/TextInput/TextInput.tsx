import Image from "next/image";
import React from "react";

type TProps = {
  icon?: React.ReactNode;
  fullWidth?: boolean;
  placeholder?: string;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  value?: string;
  label?: string;
  className?: string;
  name?: string;
  iconPosition?: "left" | "right";
  type?: "number" | "text" | "file" | "password" | "email";
  [x: string]: any;
};

export const TextInput: React.FC<TProps> = ({
  icon,
  fullWidth,
  placeholder,
  name,
  className,
  onChange,
  iconPosition = "left",
  value,
  label,
  type = "text",
}) => {
  return (
    <div
      className={`flex flex-col gap-2 text-gray-900 ${
        fullWidth && "w-full"
      } ${className}`}
    >
      <label className="text-gray-700 text-xs" htmlFor={`inputId-${name}`}>
        {label}
      </label>
      <div
        className={`flex items-center gap-3 px-4 py-3 w-full border-b-[1px] border-gray-800`}
      >
        {icon && iconPosition === "left" && <>{icon}</>}
        <input
          id={`inputId-${name}`}
          placeholder={placeholder}
          className="focus:outline-none w-full bg-inherit placeholder:text-gray-700"
          onChange={onChange}
          type={type}
          name={name}
          value={value}
        />
        {icon && iconPosition === "right" && <>{icon}</>}
      </div>
    </div>
  );
};
