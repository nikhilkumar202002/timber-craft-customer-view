import type { Metadata } from "next";
import type { ReactNode } from "react";
import { FiShoppingBag, FiTruck, FiEdit3, FiDroplet, FiRotateCcw } from "react-icons/fi";
import PageHero from "../components/layout/PageHero";
import FaqAccordion from "../components/content/FaqAccordion";
import CtaBanner from "../components/content/CtaBanner";
import { FAQ_GROUPS } from "../data/faqs";

export const metadata: Metadata = {
  title: "FAQs & Help Center | TimberCraft",
  description: "Answers on orders, shipping, custom commissions, timber care, returns and warranty.",
};

const groupIcons: Record<string, ReactNode> = {
  orders: <FiShoppingBag className="size-5" />,
  shipping: <FiTruck className="size-5" />,
  custom: <FiEdit3 className="size-5" />,
  care: <FiDroplet className="size-5" />,
  returns: <FiRotateCcw className="size-5" />,
};

export default function FaqsPage() {
  return (
    <div className="w-full bg-[#fcfbf9]">
      <PageHero
        eyebrow="Help Center"
        title="How Can We Help?"
        description="Quick answers to the questions we hear most. Can't find what you need? Our care team is a message away."
        breadcrumbs={[{ label: "FAQs & Help Center" }]}
        align="center"
      >
        <div className="flex flex-wrap justify-center gap-2">
          {FAQ_GROUPS.map((g) => (
            <a key={g.id} href={`#${g.id}`} className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-2 text-xs font-semibold text-neutral-700 transition-colors hover:border-neutral-950 hover:text-neutral-950">
              <span className="text-amber-800 [&>svg]:size-3.5">{groupIcons[g.id]}</span>
              {g.title}
            </a>
          ))}
        </div>
      </PageHero>

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
        {FAQ_GROUPS.map((g) => (
          <section key={g.id} id={g.id} className="scroll-mt-28">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl bg-amber-50 border border-amber-200/60 text-amber-800">
                {groupIcons[g.id]}
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-neutral-900">{g.title}</h2>
            </div>
            <FaqAccordion items={g.items} />
          </section>
        ))}
      </div>

      <CtaBanner
        eyebrow="Still Need Help?"
        title="Talk to a Real Person"
        description="Our care team and master carvers reply within one business day — or instantly on WhatsApp during studio hours."
        primary={{ label: "Contact Support", href: "/contact" }}
        points={["Mon – Sat, 9 AM – 7 PM", "Replies within 24 hours"]}
      />
    </div>
  );
}
