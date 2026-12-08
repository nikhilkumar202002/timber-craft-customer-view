import React from "react";
import { FieldLabel, FieldMessage, fieldBaseClass, fieldStateClass } from "./Input";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  hint?: string;
  error?: string;
  containerClassName?: string;
}

export default function Textarea({
  label,
  hint,
  error,
  id,
  required,
  rows = 5,
  className = "",
  containerClassName = "",
  ...props
}: TextareaProps) {
  const fieldId = id ?? props.name;
  const messageId = fieldId ? `${fieldId}-message` : undefined;

  return (
    <div className={containerClassName}>
      {label && (
        <FieldLabel htmlFor={fieldId} required={required}>
          {label}
        </FieldLabel>
      )}
      <textarea
        id={fieldId}
        rows={rows}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={hint || error ? messageId : undefined}
        className={`${fieldBaseClass} ${fieldStateClass(error)} resize-y leading-relaxed ${className}`}
        {...props}
      />
      <FieldMessage hint={hint} error={error} id={messageId} />
    </div>
  );
}
