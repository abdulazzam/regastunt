import React from "react";

type TProps = {
  fullWidth?: boolean;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  value?: string;
  name?: string
  label?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  className?: string;
  [x: string]: any;
};

export const Checkbox: React.FC<TProps> = ({
  className,
  fullWidth,
  checked, 
  defaultChecked,
  name,
  label,
  onChange,
  value,
}) => {
  return (
    <div className={`flex items-center ${fullWidth && "w-full"} ${className}`}>
      <input
      id={`inputId-${name}`}
        onChange={onChange}
        type="checkbox"
        name={name}
        checked={checked}
        defaultChecked={defaultChecked}
        value={value}
        className="w-4 h-4 text-primary-cyan bg-gray-100 border-gray-900 rounded focus:ring-blue-500"
      />
      <label className="ms-2 text-sm font-medium text-gray-800" htmlFor={`inputId-${name}`}>{label}</label>
    </div>
  );
};
