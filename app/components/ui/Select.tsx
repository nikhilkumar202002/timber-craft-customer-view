import React from "react";
import { FiChevronDown } from "react-icons/fi";
import { FieldLabel, FieldMessage, fieldBaseClass, fieldStateClass } from "./Input";

export interface SelectOption {
  label: string;
  value: string;
}

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  hint?: string;
  error?: string;
  options: SelectOption[];
  placeholder?: string;
  containerClassName?: string;
}

export default function Select({
  label,
  hint,
  error,
  options,
  placeholder,
  id,
  required,
  className = "",
  containerClassName = "",
  ...props
}: SelectProps) {
  const fieldId = id ?? props.name;
  const messageId = fieldId ? `${fieldId}-message` : undefined;

  return (
    <div className={containerClassName}>
      {label && (
        <FieldLabel htmlFor={fieldId} required={required}>
          {label}
        </FieldLabel>
      )}
      <div className="relative">
        <select
          id={fieldId}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={hint || error ? messageId : undefined}
          className={`${fieldBaseClass} ${fieldStateClass(error)} appearance-none pr-10 cursor-pointer ${className}`}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <FiChevronDown className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-neutral-400" />
      </div>
      <FieldMessage hint={hint} error={error} id={messageId} />
    </div>
  );
}
