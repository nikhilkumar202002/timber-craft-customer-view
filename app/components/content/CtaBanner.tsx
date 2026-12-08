import React from "react";
import { FiArrowRight, FiCheckCircle } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa6";
import Button from "../ui/Button";

interface CtaBannerProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  primary?: { label: string; href: string };
  showWhatsApp?: boolean;
  points?: string[];
}

export default function CtaBanner({
  eyebrow = "Ready to Create Something Extraordinary?",
  title = "Start Your Custom Commission Today",
  description = "Share your requirements with our design team. We offer free consultation, 3D renderings, and transparent pricing before chisel touches wood.",
  primary = { label: "Request Custom Quote", href: "/custom-artwork/request" },
  showWhatsApp = true,
  points = ["Free 1-on-1 Consultation", "Photo & Video Updates", "100% Solid Seasoned Wood"],
}: CtaBannerProps) {
  return (
    <section className="w-full py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-neutral-900 bg-black p-8 sm:p-10 lg:p-12 text-white">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-400">{eyebrow}</span>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold">{title}</h2>
              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed max-w-xl">{description}</p>
              {points.length > 0 && (
                <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-neutral-300">
                  {points.map((p) => (
                    <span key={p} className="flex items-center gap-1.5">
                      <FiCheckCircle className="size-3.5 text-amber-400" />
                      {p}
                    </span>
                  ))}
                </div>
              )}
            </div>
            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3 justify-center">
              <Button
                href={primary.href}
                variant="white"
                size="lg"
                rounded="xl"
                rightIcon={<FiArrowRight className="size-4" />}
                className="font-bold text-neutral-950"
              >
                {primary.label}
              </Button>
              {showWhatsApp && (
                <a
                  href="https://wa.me/919876543210?text=Hi%20TimberCraft,%20I'd%20like%20to%20discuss%20a%20custom%20woodcraft%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl border border-neutral-800 bg-neutral-900 px-6 py-3.5 text-xs sm:text-sm font-bold text-white transition-all duration-200 hover:border-emerald-600 hover:bg-emerald-950/40 hover:text-emerald-400"
                >
                  <FaWhatsapp className="size-4 text-emerald-400" />
                  <span>Chat with Master Carver</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
