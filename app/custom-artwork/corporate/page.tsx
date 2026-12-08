import type { Metadata } from "next";
import Image from "next/image";
import { FiAward, FiBriefcase, FiGift, FiTruck, FiCheckCircle, FiArrowRight } from "react-icons/fi";
import PageHero from "../../components/layout/PageHero";
import SectionHeading from "../../components/content/SectionHeading";
import CtaBanner from "../../components/content/CtaBanner";
import Button from "../../components/ui/Button";

export const metadata: Metadata = {
  title: "Corporate Orders & Trophies | TimberCraft",
  description: "Hand-carved trophies, awards and corporate gifts in solid hardwood — engraved with your brand, delivered on schedule.",
};

const offerings = [
  { icon: FiAward, title: "Awards & Trophies", text: "Excellence awards, long-service plaques and event trophies in teak and rosewood." },
  { icon: FiGift, title: "Festive & Client Gifting", text: "Diwali hampers, idols and desk objects with personalised messaging." },
  { icon: FiBriefcase, title: "Office & Lobby Art", text: "Carved logos, reception wall panels and statement sculptures." },
  { icon: FiTruck, title: "Multi-City Dispatch", text: "Individually crated and delivered to every office or recipient address." },
];

const tiers = [
  { qty: "10 – 49 pieces", discount: "10% off", lead: "3–4 weeks" },
  { qty: "50 – 199 pieces", discount: "15% off", lead: "4–6 weeks" },
  { qty: "200+ pieces", discount: "Custom pricing", lead: "Planned with you" },
];

export default function CorporatePage() {
  return (
    <div className="w-full bg-[#fcfbf9]">
      <PageHero
        eyebrow="Corporate & Bulk Orders"
        title="Recognition That Lasts Longer Than the Applause"
        description="Swap acrylic and metal for hand-carved hardwood. Our corporate studio makes trophies and gifts your people will keep on their shelves for decades."
        breadcrumbs={[{ label: "Custom Artwork", href: "/custom-artwork" }, { label: "Corporate Orders" }]}
        image={{ src: "/category/Wooden_Elephant_Lifestyle.png", alt: "Hand-carved rosewood corporate gift" }}
      >
        <div className="flex flex-wrap gap-3">
          <Button href="/custom-artwork/request" variant="primary" size="md" rounded="full" rightIcon={<FiArrowRight className="size-4" />}>
            Request a Corporate Quote
          </Button>
          <Button href="/categories/trophies-awards" variant="secondary" size="md" rounded="full">
            Browse Trophies
          </Button>
        </div>
      </PageHero>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="What We Make" title="For Teams, Clients and Spaces" align="center" />
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {offerings.map((o) => {
              const Icon = o.icon;
              return (
                <div key={o.title} className="group rounded-2xl border border-neutral-200/80 bg-white p-6 shadow-xs transition-all hover:border-neutral-400 hover:shadow-md">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-amber-50 border border-amber-200/60 text-amber-800 transition-colors group-hover:bg-neutral-950 group-hover:border-neutral-950 group-hover:text-amber-400">
                    <Icon className="size-5" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-neutral-900">{o.title}</h3>
                  <p className="mt-2 text-xs sm:text-sm text-neutral-600 leading-relaxed">{o.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-black">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <SectionHeading
              eyebrow="Volume Pricing"
              title="Better Value at Every Scale"
              description="Every piece is still hand-finished and individually inspected — whether you order ten or ten thousand."
              tone="dark"
            />
            <ul className="mt-6 space-y-2.5">
              {["Free logo engraving & design proof", "Dedicated account manager", "GST invoicing & PO payments", "Sample piece before bulk production"].map((p) => (
                <li key={p} className="flex items-center gap-2.5 text-sm text-neutral-300">
                  <FiCheckCircle className="size-4 text-amber-400 shrink-0" />{p}
                </li>
              ))}
            </ul>
          </div>
          <div className="overflow-hidden rounded-2xl border border-neutral-800">
            <table className="w-full text-left text-sm">
              <thead className="bg-neutral-900 text-[11px] uppercase tracking-wider text-neutral-400">
                <tr><th className="px-5 py-3.5 font-bold">Quantity</th><th className="px-5 py-3.5 font-bold">Pricing</th><th className="px-5 py-3.5 font-bold">Lead Time</th></tr>
              </thead>
              <tbody className="divide-y divide-neutral-900 bg-neutral-950 text-white">
                {tiers.map((t) => (
                  <tr key={t.qty}>
                    <td className="px-5 py-4 font-semibold">{t.qty}</td>
                    <td className="px-5 py-4 font-bold text-amber-400">{t.discount}</td>
                    <td className="px-5 py-4 text-neutral-400">{t.lead}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-5">
          {["/category/Wooden_Ganesha_Shelf_Display.png", "/category/Wooden_Krishna_Lifestyle_Shot.png", "/category/Wooden_Chopping_Board_Overhead.png"].map((src, i) => (
            <div key={i} className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-neutral-200/90 shadow-xs">
              <Image src={src} alt="Corporate commission example" fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
            </div>
          ))}
        </div>
      </section>

      <CtaBanner
        eyebrow="Planning an Event or Festive Gifting?"
        title="Get a Corporate Quote in 48 Hours"
        description="Share quantities, deadline and branding. We'll send a design proof, sample timeline and volume pricing."
        primary={{ label: "Request Corporate Quote", href: "/custom-artwork/request" }}
        points={["Free design proof", "Sample before bulk", "Pan-India & global dispatch"]}
      />
    </div>
  );
}
