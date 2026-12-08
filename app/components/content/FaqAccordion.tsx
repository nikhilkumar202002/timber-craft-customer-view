import React from "react";
import { FiPlus } from "react-icons/fi";

export interface FaqItem {
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  items: FaqItem[];
  className?: string;
}

/** Native <details> accordion: accessible and works without client JavaScript. */
export default function FaqAccordion({ items, className = "" }: FaqAccordionProps) {
  return (
    <div className={`divide-y divide-neutral-200/80 rounded-2xl border border-neutral-200/90 bg-white shadow-xs ${className}`}>
      {items.map((item) => (
        <details key={item.question} className="group px-5 sm:px-6 [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 sm:py-5 text-sm sm:text-base font-semibold text-neutral-900 transition-colors hover:text-amber-800">
            <span>{item.question}</span>
            <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-neutral-200 bg-neutral-50 text-neutral-600 transition-all duration-200 group-open:rotate-45 group-open:border-neutral-950 group-open:bg-neutral-950 group-open:text-white">
              <FiPlus className="size-3.5" />
            </span>
          </summary>
          <p className="pb-5 pr-10 text-xs sm:text-sm leading-relaxed text-neutral-600">
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
