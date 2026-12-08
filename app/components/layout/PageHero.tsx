import React from "react";
import Image from "next/image";
import Breadcrumbs, { BreadcrumbItem } from "./Breadcrumbs";

interface PageHeroProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  breadcrumbs?: BreadcrumbItem[];
  /** "light" sits on the warm paper background, "dark" is the black studio band. */
  variant?: "light" | "dark";
  image?: { src: string; alt: string };
  align?: "left" | "center";
  children?: React.ReactNode;
}

export default function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  variant = "light",
  image,
  align = "left",
  children,
}: PageHeroProps) {
  const isDark = variant === "dark";
  const centered = align === "center" && !image;

  return (
    <section
      className={`relative w-full overflow-hidden border-b ${
        isDark ? "bg-black text-white border-neutral-900" : "bg-[#fcfbf9] border-neutral-200/80"
      }`}
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 pb-12 sm:pb-16">
        {breadcrumbs && (
          <Breadcrumbs items={breadcrumbs} tone={isDark ? "dark" : "light"} className="mb-8 sm:mb-10" />
        )}

        <div className={image ? "grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center" : ""}>
          <div className={`${image ? "lg:col-span-7" : ""} ${centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}`}>
            {eyebrow && (
              <div
                className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 mb-4 border ${
                  isDark ? "bg-neutral-900 border-neutral-800" : "bg-amber-100/90 border-amber-200/70"
                }`}
              >
                <span className={`size-1.5 rounded-full ${isDark ? "bg-amber-400" : "bg-amber-700"}`} />
                <span
                  className={`text-[11px] font-bold uppercase tracking-widest ${
                    isDark ? "text-amber-400" : "text-amber-900"
                  }`}
                >
                  {eyebrow}
                </span>
              </div>
            )}
            <h1
              className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.1] ${
                isDark ? "text-white" : "text-neutral-900"
              }`}
            >
              {title}
            </h1>
            {description && (
              <p
                className={`mt-4 text-sm sm:text-base leading-relaxed ${
                  isDark ? "text-neutral-400" : "text-neutral-600"
                } ${centered ? "mx-auto max-w-2xl" : "max-w-2xl"}`}
              >
                {description}
              </p>
            )}
            {children && <div className="mt-7">{children}</div>}
          </div>

          {image && (
            <div className="lg:col-span-5">
              <div
                className={`relative aspect-[4/3] w-full overflow-hidden rounded-3xl border shadow-xl ${
                  isDark ? "border-neutral-800" : "border-neutral-200/90"
                }`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
