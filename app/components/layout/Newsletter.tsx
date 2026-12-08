"use client";

import React, { useState } from "react";
import { FiMail, FiCheckCircle, FiArrowRight } from "react-icons/fi";

interface NewsletterProps {
  title?: string;
  description?: string;
}

export default function Newsletter({
  title = "Letters from the Workshop",
  description = "Monthly notes on new carvings, timber care rituals, and early access to limited editions. No noise — just craft.",
}: NewsletterProps) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
  };

  return (
    <section className="w-full py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-amber-200/60 bg-amber-50/60 p-8 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-amber-900">Newsletter</span>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900">{title}</h2>
              <p className="mt-2 text-sm text-neutral-600 leading-relaxed max-w-lg">{description}</p>
            </div>

            {subscribed ? (
              <div role="status" className="flex items-center gap-3 rounded-2xl border border-emerald-200 bg-white p-5">
                <FiCheckCircle className="size-6 text-emerald-600 shrink-0" />
                <div>
                  <p className="text-sm font-bold text-neutral-900">You&apos;re on the list.</p>
                  <p className="text-xs text-neutral-600">Watch {email} for our next workshop letter.</p>
                </div>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="flex flex-col sm:flex-row gap-3">
                <label htmlFor="newsletter-email" className="sr-only">Email address</label>
                <div className="relative flex-1">
                  <FiMail className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-neutral-400" />
                  <input
                    id="newsletter-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-neutral-200 bg-white py-3.5 pl-11 pr-4 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-900 focus:outline-hidden"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-neutral-950 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-neutral-800"
                >
                  Subscribe
                  <FiArrowRight className="size-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
