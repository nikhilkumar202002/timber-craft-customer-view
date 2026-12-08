import React from "react";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  containerClassName?: string;
}

export const fieldBaseClass =
  "w-full rounded-xl border bg-white px-3.5 py-2.5 text-xs sm:text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-hidden transition-colors disabled:bg-neutral-50 disabled:text-neutral-500";

export function fieldStateClass(error?: string) {
  return error
    ? "border-red-400 focus:border-red-600"
    : "border-neutral-200 focus:border-neutral-900";
}

export function FieldLabel({
  htmlFor,
  children,
  required,
}: {
  htmlFor?: string;
  children: React.ReactNode;
  required?: boolean;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="block text-xs font-semibold text-neutral-800 mb-1.5"
    >
      {children}
      {required && <span className="ml-0.5 text-amber-800">*</span>}
    </label>
  );
}

export function FieldMessage({ hint, error, id }: { hint?: string; error?: string; id?: string }) {
  if (error) {
    return (
      <p id={id} className="mt-1.5 text-[11px] font-medium text-red-600">
        {error}
      </p>
    );
  }
  if (hint) {
    return (
      <p id={id} className="mt-1.5 text-[11px] text-neutral-500">
        {hint}
      </p>
    );
  }
  return null;
}

export default function Input({
  label,
  hint,
  error,
  leftIcon,
  id,
  required,
  className = "",
  containerClassName = "",
  ...props
}: InputProps) {
  const inputId = id ?? props.name;
  const messageId = inputId ? `${inputId}-message` : undefined;

  return (
    <div className={containerClassName}>
      {label && (
        <FieldLabel htmlFor={inputId} required={required}>
          {label}
        </FieldLabel>
      )}
      <div className="relative">
        {leftIcon && (
          <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400">
            {leftIcon}
          </span>
        )}
        <input
          id={inputId}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={hint || error ? messageId : undefined}
          className={`${fieldBaseClass} ${fieldStateClass(error)} ${leftIcon ? "pl-10" : ""} ${className}`}
          {...props}
        />
      </div>
      <FieldMessage hint={hint} error={error} id={messageId} />
    </div>
  );
}
