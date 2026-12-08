import React from "react";
import Image from "next/image";
import { FiCheckCircle, FiStar } from "react-icons/fi";

interface AuthShellProps {
  eyebrow: string;
  title: string;
  description: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

const perks = [
  "Track orders and custom commissions",
  "Save addresses for faster checkout",
  "Early access to limited editions",
];

export default function AuthShell({ eyebrow, title, description, children, footer }: AuthShellProps) {
  return (
    <div className="w-full bg-[#fcfbf9] py-10 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 overflow-hidden rounded-3xl border border-neutral-200/90 bg-white shadow-xl">
          {/* Visual panel */}
          <div className="relative hidden lg:block min-h-[640px] bg-black">
            <Image src="/category/Wooden_Krishna_Lifestyle_Shot.png" alt="" fill priority sizes="50vw" className="object-cover opacity-60" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-10 text-white">
              <div className="flex items-center gap-1 mb-3">
                {[...Array(5)].map((_, i) => <FiStar key={i} className="size-3.5 fill-amber-400 text-amber-400" />)}
                <span className="ml-1 text-xs font-bold">Loved by 18,000+ patrons</span>
              </div>
              <h2 className="text-2xl font-bold leading-tight">Heirlooms, carved by hand and kept for generations.</h2>
              <ul className="mt-5 space-y-2">
                {perks.map((p) => (
                  <li key={p} className="flex items-center gap-2 text-sm text-neutral-300">
                    <FiCheckCircle className="size-4 text-amber-400 shrink-0" />{p}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Form panel */}
          <div className="p-6 sm:p-10 lg:p-12 flex flex-col justify-center">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-900">{eyebrow}</span>
            <h1 className="mt-1.5 text-2xl sm:text-3xl font-extrabold tracking-tight text-neutral-900">{title}</h1>
            <p className="mt-2 text-sm text-neutral-600">{description}</p>
            <div className="mt-8">{children}</div>
            {footer && <div className="mt-8 pt-6 border-t border-neutral-100 text-center text-sm text-neutral-600">{footer}</div>}
          </div>
        </div>
      </div>
    </div>
  );
}
