"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { FiCheckCircle, FiArrowRight, FiHome, FiMessageCircle, FiEdit3, FiFileText } from "react-icons/fi";
import Button from "../../components/ui/Button";

const nextSteps = [
  { icon: FiMessageCircle, title: "Consultation call", text: "A designer reaches out within 24 hours to understand the details." },
  { icon: FiEdit3, title: "Concept & quote", text: "You receive a sketch, timber recommendation and fixed quote within 48 hours." },
  { icon: FiFileText, title: "Approve & begin", text: "Once you approve and pay the 40% advance, carving begins with regular updates." },
];

function SuccessContent() {
  const params = useSearchParams();
  const ref = params.get("ref") || "CA-2026-000";
  const name = params.get("name");

  return (
    <div className="mx-auto max-w-2xl text-center py-12 sm:py-20 px-4">
      <div className="mx-auto mb-6 flex size-20 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 ring-8 ring-emerald-50/50">
        <FiCheckCircle className="size-10" />
      </div>
      <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-900">
        Request Received
      </span>
      <h1 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-neutral-900">
        {name ? `Thank you, ${name}!` : "Thank you!"}
      </h1>
      <p className="mt-2 text-sm sm:text-base text-neutral-600">
        Your commission brief is with our master carvers. We can&apos;t wait to bring your vision to life.
      </p>

      <div className="mt-8 rounded-2xl border border-neutral-200/90 bg-white p-6 shadow-xs text-left">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-neutral-100 pb-4">
          <div>
            <span className="text-xs text-neutral-500 uppercase tracking-wider font-semibold">Commission Reference</span>
            <p className="text-lg font-mono font-bold text-neutral-900">{ref}</p>
          </div>
          <div className="sm:text-right">
            <span className="text-xs text-neutral-500 uppercase tracking-wider font-semibold">Status</span>
            <p className="text-sm font-bold text-amber-800 flex items-center gap-1.5 sm:justify-end">
              <span className="size-2 rounded-full bg-amber-500 animate-pulse" />
              Awaiting Design Review
            </p>
          </div>
        </div>

        <ol className="mt-5 space-y-4">
          {nextSteps.map((s, i) => {
            const Icon = s.icon;
            return (
              <li key={s.title} className="flex items-start gap-3">
                <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-amber-50 border border-amber-200/60 text-amber-800">
                  <Icon className="size-4" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-neutral-900">
                    <span className="text-neutral-400 mr-1.5">{i + 1}.</span>{s.title}
                  </h2>
                  <p className="text-xs text-neutral-600 mt-0.5">{s.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
        <Button href="/account/custom-orders" variant="primary" size="lg" rounded="full" rightIcon={<FiArrowRight className="size-4" />} className="w-full sm:w-auto">
          Track My Commission
        </Button>
        <Button href="/" variant="secondary" size="lg" rounded="full" leftIcon={<FiHome className="size-4" />} className="w-full sm:w-auto">
          Back to Home
        </Button>
      </div>
    </div>
  );
}

export default function CustomArtworkSuccessPage() {
  return (
    <div className="w-full bg-[#fcfbf9] min-h-screen">
      <Suspense fallback={<div className="mx-auto max-w-2xl text-center py-20 text-neutral-500 text-sm">Loading…</div>}>
        <SuccessContent />
      </Suspense>
    </div>
  );
}
