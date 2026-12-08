import React from "react";
import { FiFeather, FiSun, FiTool, FiDroplet, FiPackage, FiSearch } from "react-icons/fi";
import SectionHeading from "../content/SectionHeading";

export const craftProcess = [
  {
    step: "01",
    title: "Timber Selection",
    duration: "Week 1",
    description: "Each log is hand-graded for grain density, moisture and figure. Only A-grade heartwood moves to the studio.",
    icon: FiSearch,
  },
  {
    step: "02",
    title: "Natural Seasoning",
    duration: "18–24 months",
    description: "Timber rests in shaded, ventilated sheds until it reaches dimensional equilibrium, so it won't crack or warp later.",
    icon: FiSun,
  },
  {
    step: "03",
    title: "Sketch & Rough-Out",
    duration: "Days 1–5",
    description: "Master carvers transfer the iconography onto the block and remove bulk wood with mallet and gouge.",
    icon: FiFeather,
  },
  {
    step: "04",
    title: "Fine Hand-Carving",
    duration: "Weeks 2–6",
    description: "Faces, ornaments and textures are carved by hand with over 60 chisel profiles — no CNC, no shortcuts.",
    icon: FiTool,
  },
  {
    step: "05",
    title: "Natural Finishing",
    duration: "Days 3–7",
    description: "Sanded through seven grits, then sealed with beeswax, linseed oil or 24K gold leaf as specified.",
    icon: FiDroplet,
  },
  {
    step: "06",
    title: "Inspection & Crating",
    duration: "Final 2 days",
    description: "Every piece is signed, inspected under raking light, and packed in a custom shock-proof wooden crate.",
    icon: FiPackage,
  },
];

interface CraftsmanshipSectionProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  tone?: "light" | "dark";
}

export default function CraftsmanshipSection({
  eyebrow = "From Forest to Heirloom",
  title = "Six Stages of a TimberCraft Piece",
  description = "Every carving passes through the same unhurried journey — the way our families have worked wood for generations.",
  tone = "light",
}: CraftsmanshipSectionProps) {
  const isDark = tone === "dark";

  return (
    <section className={`w-full py-16 sm:py-20 lg:py-24 ${isDark ? "bg-black" : ""}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={eyebrow} title={title} description={description} align="center" tone={tone} />

        <ol className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {craftProcess.map((item) => {
            const Icon = item.icon;
            return (
              <li
                key={item.step}
                className={`group relative flex flex-col rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 ${
                  isDark
                    ? "border-neutral-900 bg-neutral-950 hover:border-neutral-800"
                    : "border-neutral-200/80 bg-white shadow-xs hover:border-neutral-400 hover:shadow-md"
                }`}
              >
                <div className="flex items-center justify-between mb-5">
                  <div
                    className={`flex size-11 items-center justify-center rounded-xl border ${
                      isDark
                        ? "border-neutral-800 bg-neutral-900 text-amber-400"
                        : "border-amber-200/60 bg-amber-50 text-amber-800 group-hover:bg-neutral-950 group-hover:border-neutral-950 group-hover:text-amber-400 transition-colors"
                    }`}
                  >
                    <Icon className="size-5" />
                  </div>
                  <span
                    className={`text-2xl font-extrabold transition-colors ${
                      isDark ? "text-neutral-700 group-hover:text-amber-500/60" : "text-neutral-200 group-hover:text-amber-700/50"
                    }`}
                  >
                    {item.step}
                  </span>
                </div>
                <h3 className={`text-base font-bold ${isDark ? "text-white" : "text-neutral-900"}`}>{item.title}</h3>
                <p className={`mt-2 text-xs sm:text-sm leading-relaxed ${isDark ? "text-neutral-400" : "text-neutral-600"}`}>
                  {item.description}
                </p>
                <span
                  className={`mt-5 w-fit rounded-md px-2 py-0.5 text-[10px] font-semibold ${
                    isDark ? "bg-neutral-900 text-amber-400/90" : "bg-neutral-100 text-neutral-700"
                  }`}
                >
                  {item.duration}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
