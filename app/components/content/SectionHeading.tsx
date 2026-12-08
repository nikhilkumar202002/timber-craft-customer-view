import React from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  action?: React.ReactNode;
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  action,
  className = "",
}: SectionHeadingProps) {
  const isDark = tone === "dark";
  const centered = align === "center";

  return (
    <div
      className={`${
        centered
          ? "mx-auto max-w-3xl text-center"
          : "flex flex-col md:flex-row md:items-end md:justify-between gap-4"
      } ${className}`}
    >
      <div className={centered ? "" : "max-w-2xl"}>
        {eyebrow && (
          <span
            className={`text-xs font-bold uppercase tracking-widest ${
              isDark ? "text-amber-400" : "text-amber-900"
            }`}
          >
            {eyebrow}
          </span>
        )}
        <h2
          className={`mt-1.5 text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight leading-tight ${
            isDark ? "text-white" : "text-neutral-900"
          }`}
        >
          {title}
        </h2>
        {description && (
          <p
            className={`mt-3 text-sm sm:text-base leading-relaxed ${
              isDark ? "text-neutral-400" : "text-neutral-600"
            }`}
          >
            {description}
          </p>
        )}
      </div>
      {action && !centered && <div className="shrink-0">{action}</div>}
    </div>
  );
}
