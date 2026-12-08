import React from "react";
import Link from "next/link";
import { FiChevronRight, FiHome } from "react-icons/fi";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  tone?: "light" | "dark";
  className?: string;
}

/** Home › ... › Current page. The last item is rendered as the current page. */
export default function Breadcrumbs({ items, tone = "light", className = "" }: BreadcrumbsProps) {
  const isDark = tone === "dark";
  const linkClass = isDark
    ? "text-neutral-400 hover:text-white"
    : "text-neutral-500 hover:text-neutral-950";
  const currentClass = isDark ? "text-white" : "text-neutral-900";
  const sepClass = isDark ? "text-neutral-600" : "text-neutral-300";

  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-1.5 text-xs font-semibold">
        <li>
          <Link href="/" className={`inline-flex items-center gap-1.5 transition-colors ${linkClass}`}>
            <FiHome className="size-3.5" />
            <span>Home</span>
          </Link>
        </li>
        {items.map((item, i) => {
          const isLast = i === items.length - 1;
          return (
            <li key={`${item.label}-${i}`} className="inline-flex items-center gap-1.5">
              <FiChevronRight className={`size-3.5 ${sepClass}`} aria-hidden="true" />
              {item.href && !isLast ? (
                <Link href={item.href} className={`transition-colors ${linkClass}`}>
                  {item.label}
                </Link>
              ) : (
                <span aria-current={isLast ? "page" : undefined} className={`font-bold truncate max-w-[16rem] ${currentClass}`}>
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
