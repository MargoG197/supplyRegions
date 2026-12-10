import { InputHTMLAttributes, forwardRef, useState, useEffect, ReactNode } from "react";
import classNames from "classnames";
import {
  formatDateInput,
  isValidDateString,
  formatWeightInput,
  isValidWeightString,
} from "~/shared/lib/validateDate";

type InputMode = "text" | "date" | "weight" | "integer" | "email" | "password";

interface FormInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: string;
  hint?: string;
  mode?: InputMode;
  rightElement?: ReactNode;
  externalError?: string | null
  disabled?: boolean
}

export const FormInput = forwardRef<HTMLInputElement, FormInputProps>(
  (
    { label, hint, className, mode = "text", rightElement, onChange, externalError, value, disabled, ...props },
    ref,
  ) => {
    const [error, setError] = useState<string | null>(null);
    
    const displayError = externalError || error;
    const displayHint =  displayError === "empty" ? '' : displayError || hint;
    
    useEffect(() => {
      if (typeof value !== "string") return;

      if (mode === "date") {
        if (value.length === 10) {
          setError(isValidDateString(value) ? null : "Проверьте формат и значение даты");
        } else {
          setError(null);
        }
      } else if (mode === "weight") {
        if (value && !isValidWeightString(value)) {
          setError("Введите корректный вес");
        } else {
          setError(null);
        }
      } else if (mode === "email") {
        if (value.length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          setError("Введите корректный email");
        } else {
          setError(null);
        }
      }
    }, [value, mode]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      let formatted = e.target.value;

      if (mode === "date") formatted = formatDateInput(formatted);
      else if (mode === "weight") formatted = formatWeightInput(formatted);
      else if (mode === "integer") formatted = e.target.value.replace(/\D/g, "");

      const syntheticEvent = {
        ...e,
        target: { ...e.target, value: formatted },
      } as React.ChangeEvent<HTMLInputElement>;

      onChange?.(syntheticEvent);
    };

    const computedType = 
      mode === "password" ? "password" : 
      mode === "email" ? "email" : 
      "text";

    const computedInputMode = 
      mode === "date" || mode === "integer" ? "numeric" : 
      mode === "weight" ? "decimal" : 
      mode === "email" ? "email" : 
      "text";

    return (
      <div className="flex flex-col gap-1.5 w-full items-start">
        <label className={classNames("font-caption-regular dark:text-light-gray-1")}>
          {label}
        </label>

        <div className="relative w-full">
          <input
            ref={ref}
            value={value}
            onChange={handleChange}
            type={computedType}
            inputMode={computedInputMode}
            disabled={disabled}
            className={classNames(
              "w-full min-h-12 px-3 py-3.75 bg-light-gray-1 dark:bg-light-gray-6 rounded-xs outline-none",
              "font-bodytext-regular  dark:text-light-gray-white",
              "placeholder:text-light-gray-4 dark:placeholder:text-light-gray-5",
              displayError && "ring-1 ring-light-error-red",
              disabled && 'text-light-gray-4',
              className,
            )}
            {...props}
          />
          
          {rightElement && (
            <div className="absolute right-0.5 top-1/2 -translate-y-1/2 flex items-center justify-center">
              {rightElement}
            </div>
          )}
        </div>

        {displayHint && (
          <span
            className={classNames(
              "font-caption-regular",
              displayError ? "text-light-error-red" : "text-light-gray-4 dark:text-light-gray-3",
            )}
          >
            {displayHint}
          </span>
        )}
      </div>
    );
  },
);
FormInput.displayName = "FormInput";