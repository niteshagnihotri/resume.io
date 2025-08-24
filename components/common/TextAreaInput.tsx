import React from "react";
import type {
  FieldErrors,
  FieldValues,
  Path,
  RegisterOptions,
  UseFormRegister,
} from "react-hook-form";
import InputError from "./InputError";
import { cn } from "@/utils/helper";

interface TextAreaInputProps<T extends FieldValues> {
  label?: string;
  name: Path<T>;
  required?: boolean;
  defaultVal?: string;
  placeholder?: string;
  className?: string;
  labelClassName?: string;
  isLabelVisible?: boolean;
  options?: RegisterOptions<T, Path<T>>;
  register: UseFormRegister<T>;
  errors: FieldErrors<T>;
  isDisabled?: boolean;
  variant?: "filled" | "outline";
  rows?: number;
  resize?: "none" | "vertical" | "horizontal" | "both";
  onChange?: React.ChangeEventHandler<HTMLTextAreaElement>;
  manualOnKeyDown?: React.KeyboardEventHandler<HTMLTextAreaElement>;
  minimize?: boolean;
}

/* eslint-disable @typescript-eslint/no-explicit-any */
const getNestedProperty = (obj: any, path: string) => {
  const keys = path.replace(/\[(\d+)]/g, ".$1").split(".");
  return keys.reduce((acc, key) => acc && acc[key], obj);
};
/* eslint-enable @typescript-eslint/no-explicit-any */

const TextAreaInput = <T extends FieldValues>({
  label,
  name,
  placeholder,
  required = false,
  defaultVal = "",
  className = "",
  labelClassName = "",
  isLabelVisible = true,
  register,
  errors,
  options = {},
  isDisabled = false,
  variant = "outline",
  rows = 3,
  resize = "vertical",
  onChange,
  manualOnKeyDown,
  minimize,
}: TextAreaInputProps<T>) => {
  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && manualOnKeyDown) {
      manualOnKeyDown(event);
    }
  };

  return (
    <div className={cn("", minimize ? "w-max" : "w-full")}>
      <label
        htmlFor={name}
        className={cn(
          `text-sm`,
          isLabelVisible ? "block mb-1" : "hidden",
          labelClassName,
        )}
      >
        {label} {required && <span className="text-red-500">*</span>}
      </label>

      <textarea
        id={name}
        {...register(name, {
          required: required
            ? `${label || "This field"} is required!`
            : false,
          ...options,
        })}
        placeholder={placeholder}
        rows={rows}
        defaultValue={defaultVal}
        onChange={onChange}
        onKeyDown={handleKeyDown}
        disabled={isDisabled}
        className={cn(
          `w-full rounded-md px-2.5 py-2 text-sm focus:outline-none bg-white`,
          variant === "outline"
            ? "border"
            : "border border-transparent bg-gray-100",
          resize === "none" && "resize-none",
          resize === "vertical" && "resize-y",
          resize === "horizontal" && "resize-x",
          resize === "both" && "resize",
          className,
        )}
      />

      {getNestedProperty(errors, name) && (
        <InputError message={getNestedProperty(errors, name)?.message} />
      )}
    </div>
  );
};

export default TextAreaInput;