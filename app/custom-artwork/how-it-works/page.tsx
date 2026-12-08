import type { Metadata } from "next";
import { FiMessageSquare, FiEdit3, FiLayers, FiCamera, FiDroplet, FiPackage, FiArrowRight } from "react-icons/fi";
import PageHero from "../../components/layout/PageHero";
import SectionHeading from "../../components/content/SectionHeading";
import FaqAccordion from "../../components/content/FaqAccordion";
import CtaBanner from "../../components/content/CtaBanner";
import Button from "../../components/ui/Button";
import { FAQ_GROUPS } from "../../data/faqs";

export const metadata: Metadata = {
  title: "How Custom Commissions Work | TimberCraft",
  description: "From your first message to a crated heirloom at your door — the six stages of a TimberCraft commission.",
};

const stages = [
  { icon: FiMessageSquare, title: "Share Your Idea", time: "Day 1", text: "Submit the request form with photos, sketches, dimensions and budget. Nothing is too rough — a phone photo is a perfect start.", you: "Send references & budget", us: "Assign a lead carver" },
  { icon: FiEdit3, title: "Consultation & Concept", time: "Days 2–3", text: "A designer calls to understand the details, then sends a concept sketch, timber recommendation and fixed quote.", you: "Review the concept", us: "Sketch & quote" },
  { icon: FiLayers, title: "Approval & Timber Selection", time: "Days 4–7", text: "Approve the design and pay a 40% advance. We hand-select a seasoned block and share photos of the exact timber.", you: "Approve & pay advance", us: "Select & photograph timber" },
  { icon: FiCamera, title: "Carving With Live Updates", time: "Weeks 2–6", text: "Receive photos and video at rough-out, detail carving and refinement. Small adjustments are welcome along the way.", you: "Watch & give feedback", us: "Carve & update" },
  { icon: FiDroplet, title: "Finishing & Final Review", time: "Week 7", text: "Sanding, natural finishing and optional gold leaf. You approve the finished piece on video before final payment.", you: "Final approval", us: "Finish & inspect" },
  { icon: FiPackage, title: "Crated & Delivered", time: "Week 8", text: "Packed in a custom wooden crate, fully insured, and delivered with a signed certificate of authenticity.", you: "Unbox your heirloom", us: "Crate, insure & ship" },
];

export default function HowItWorksPage() {
  const faqs = FAQ_GROUPS.find((g) => g.id === "custom")?.items ?? [];

  return (
    <div className="w-full bg-[#fcfbf9]">
      <PageHero
        eyebrow="How It Works"
        title="From First Sketch to Family Heirloom"
        description="A commission with TimberCraft is a collaboration. Here's exactly what happens — and when — from your first message to the moment you open the crate."
        breadcrumbs={[{ label: "Custom Artwork", href: "/custom-artwork" }, { label: "How It Works" }]}
      >
        <Button href="/custom-artwork/request" variant="primary" size="md" rounded="full" rightIcon={<FiArrowRight className="size-4" />}>
          Start Your Commission
        </Button>
      </PageHero>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Typical Timeline: 6–8 Weeks" title="Six Stages, Full Transparency" align="center" />
          <ol className="mt-12 space-y-5">
            {stages.map((s, i) => {
              const Icon = s.icon;
              return (
                <li key={s.title} className="relative grid grid-cols-[auto_1fr] gap-4 sm:gap-6">
                  <div className="flex flex-col items-center">
                    <span className="flex size-12 items-center justify-center rounded-2xl bg-neutral-950 text-amber-400 shadow-md">
                      <Icon className="size-5" />
                    </span>
                    {i < stages.length - 1 && <span className="mt-2 w-0.5 flex-1 bg-neutral-200" />}
                  </div>
                  <div className="rounded-2xl border border-neutral-200/90 bg-white p-5 sm:p-6 shadow-xs mb-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-base sm:text-lg font-bold text-neutral-900">
                        <span className="text-amber-800 mr-2">{String(i + 1).padStart(2, "0")}</span>
                        {s.title}
                      </h3>
                      <span className="rounded-md bg-neutral-100 px-2 py-0.5 text-[10px] font-semibold text-neutral-700">{s.time}</span>
                    </div>
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-neutral-600">{s.text}</p>
                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                      <p className="rounded-lg bg-amber-50 border border-amber-200/60 px-3 py-2"><span className="font-bold text-amber-900">You: </span><span className="text-neutral-700">{s.you}</span></p>
                      <p className="rounded-lg bg-neutral-50 border border-neutral-200 px-3 py-2"><span className="font-bold text-neutral-900">Us: </span><span className="text-neutral-700">{s.us}</span></p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-white border-y border-neutral-200/80">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Questions" title="Commission FAQs" align="center" />
          <FaqAccordion items={faqs} className="mt-10" />
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
