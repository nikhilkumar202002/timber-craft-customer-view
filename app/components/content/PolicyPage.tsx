import React from "react";
import Link from "next/link";
import { FiClock, FiMail } from "react-icons/fi";
import PageHero from "../layout/PageHero";
import type { BreadcrumbItem } from "../layout/Breadcrumbs";

export interface PolicySection {
  id: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  /** Optional key/value table, e.g. shipping zones. */
  table?: { head: string[]; rows: string[][] };
}

interface PolicyPageProps {
  eyebrow: string;
  title: string;
  description: string;
  lastUpdated?: string;
  sections: PolicySection[];
  breadcrumbs?: BreadcrumbItem[];
  /** Short highlight cards shown above the body (icon + title + text). */
  highlights?: { icon: React.ReactNode; title: string; text: string }[];
}

export default function PolicyPage({
  eyebrow,
  title,
  description,
  lastUpdated = "1 December 2026",
  sections,
  breadcrumbs,
  highlights,
}: PolicyPageProps) {
  return (
    <div className="w-full bg-[#fcfbf9] pb-20">
      <PageHero
        eyebrow={eyebrow}
        title={title}
        description={description}
        breadcrumbs={breadcrumbs ?? [{ label: title }]}
      >
        <p className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-500">
          <FiClock className="size-3.5" />
          Last updated {lastUpdated}
        </p>
      </PageHero>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14">
        {highlights && (
          <div className="mb-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {highlights.map((h) => (
              <div key={h.title} className="rounded-2xl border border-neutral-200/90 bg-white p-5 shadow-xs">
                <div className="flex size-10 items-center justify-center rounded-xl bg-amber-50 border border-amber-200/60 text-amber-800 mb-3">
                  {h.icon}
                </div>
                <h3 className="text-sm font-bold text-neutral-900">{h.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-neutral-600">{h.text}</p>
              </div>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Table of contents */}
          <aside className="lg:col-span-3">
            <div className="lg:sticky lg:top-28 rounded-2xl border border-neutral-200/90 bg-white p-5 shadow-xs">
              <p className="text-[11px] font-bold uppercase tracking-widest text-neutral-400 mb-3">On this page</p>
              <ol className="space-y-1">
                {sections.map((s, i) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="flex gap-2 rounded-lg px-2 py-1.5 text-xs font-medium text-neutral-600 transition-colors hover:bg-neutral-50 hover:text-neutral-950"
                    >
                      <span className="text-neutral-400 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                      <span>{s.title}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </aside>

          {/* Body */}
          <article className="lg:col-span-9 space-y-6">
            {sections.map((s, i) => (
              <section
                key={s.id}
                id={s.id}
                className="scroll-mt-28 rounded-2xl border border-neutral-200/90 bg-white p-6 sm:p-8 shadow-xs"
              >
                <h2 className="flex items-baseline gap-3 text-lg sm:text-xl font-bold text-neutral-900">
                  <span className="text-sm font-extrabold text-amber-800 tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {s.title}
                </h2>
                <div className="mt-3 space-y-3 text-sm leading-relaxed text-neutral-600">
                  {s.paragraphs?.map((p) => <p key={p}>{p}</p>)}
                  {s.bullets && (
                    <ul className="space-y-2 pl-1">
                      {s.bullets.map((b) => (
                        <li key={b} className="flex gap-2.5">
                          <span className="mt-2 size-1.5 shrink-0 rounded-full bg-amber-700" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {s.table && (
                    <div className="overflow-x-auto rounded-xl border border-neutral-200">
                      <table className="w-full text-left text-xs sm:text-sm">
                        <thead className="bg-neutral-50 text-neutral-900">
                          <tr>
                            {s.table.head.map((h) => (
                              <th key={h} className="px-4 py-3 font-bold">{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-neutral-100">
                          {s.table.rows.map((row) => (
                            <tr key={row.join("|")}>
                              {row.map((cell, ci) => (
                                <td key={ci} className={`px-4 py-3 ${ci === 0 ? "font-semibold text-neutral-900" : ""}`}>
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </section>
            ))}

            <div className="rounded-2xl border border-amber-200/60 bg-amber-50/50 p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-start gap-3">
                <FiMail className="size-5 text-amber-800 mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-bold text-neutral-900">Still have questions?</p>
                  <p className="text-xs text-neutral-600 mt-0.5">
                    Our care team replies within one business day.
                  </p>
                </div>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-xl bg-neutral-950 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-neutral-800"
              >
                Contact Support
              </Link>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
