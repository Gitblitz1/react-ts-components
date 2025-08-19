import React from "react";

export interface InputFieldProps {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
  disabled?: boolean;
  invalid?: boolean;
  variant?: "filled" | "outlined" | "ghost";
  size?: "sm" | "md" | "lg";
}

const InputField: React.FC<InputFieldProps> = ({
  value,
  onChange,
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled,
  invalid,
  variant = "outlined",
  size = "md",
}) => {
  const base = "rounded-lg focus:outline-none w-full transition-all border placeholder-gray-400";
  const sizes =
    size === "sm" ? "px-3 py-2 text-sm" : size === "lg" ? "px-4 py-3 text-lg" : "px-3.5 py-2.5";
  const variants =
    variant === "filled"
      ? "bg-gray-100 border-gray-300 focus:ring-2 focus:ring-blue-500"
      : variant === "ghost"
      ? "bg-transparent border-b border-gray-400 focus:border-blue-500"
      : "bg-white border-gray-300 focus:ring-2 focus:ring-blue-500";

  return (
    <div className="flex flex-col gap-2 w-full">
      {label && <label className="font-medium text-gray-700">{label}</label>}
      <input
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        className={`${base} ${sizes} ${variants} ${invalid ? "border-red-500 focus:ring-red-500" : ""}`}
      />
      {helperText && !invalid && <span className="text-xs text-gray-500">{helperText}</span>}
      {invalid && errorMessage && <span className="text-xs text-red-500">{errorMessage}</span>}
    </div>
  );
};

export default InputField;
