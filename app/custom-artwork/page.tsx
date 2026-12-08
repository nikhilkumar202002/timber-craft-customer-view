import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiStar } from "react-icons/fi";
import PageHero from "../components/layout/PageHero";
import SectionHeading from "../components/content/SectionHeading";
import CustomArtworkSection from "../components/home/CustomArtworkSection";
import FaqAccordion from "../components/content/FaqAccordion";
import Button from "../components/ui/Button";
import { BUDGET_OPTIONS } from "../components/custom-artwork/BudgetSelector";
import { FAQ_GROUPS } from "../data/faqs";

export const metadata: Metadata = {
  title: "Custom Artwork | TimberCraft - Bespoke Hand-Carved Commissions",
  description:
    "Commission a one-of-a-kind idol, wall panel, trophy or gift, hand-carved to your exact vision by our master artisans.",
};

const useCases = [
  { title: "Family Deity Idols", text: "Murtis carved to your tradition's iconography and your shrine's exact dimensions.", image: "/category/Wooden_Ganesha_Shelf_Display.png" },
  { title: "Carved Wall Panels", text: "Architectural reliefs, door panels and murals for homes, temples and lobbies.", image: "/category/Wooden_Krishna_Lifestyle_Shot.png" },
  { title: "Corporate Trophies", text: "Engraved awards and gifts with your logo, made in batches of 10 to 1,000.", image: "/category/Wooden_Elephant_Lifestyle.png", href: "/custom-artwork/corporate" },
  { title: "Personalised Keepsakes", text: "Wedding, housewarming and memorial gifts with names, dates and messages.", image: "/category/Wooden_Lakshmi_Lifestyle.png" },
];

const testimonials = [
  { quote: "They carved our family Ganesha from a 40-year-old photograph. My mother cried when she saw it.", name: "Priya N.", place: "Hyderabad" },
  { quote: "Twenty-five awards, each slightly different, every one perfect. Our team still talks about them.", name: "Arjun M.", place: "Head of People, Pune" },
  { quote: "The weekly videos made us feel part of the process. Worth every rupee and every week of waiting.", name: "David & Meera", place: "London" },
];

export default function CustomArtworkPage() {
  const faqs = FAQ_GROUPS.find((g) => g.id === "custom")?.items ?? [];

  return (
    <div className="w-full bg-[#fcfbf9]">
      <PageHero
        variant="dark"
        eyebrow="Bespoke Commissions"
        title="Your Vision, Carved by Master Hands"
        description="From a treasured photograph or a rough sketch to a finished heirloom — collaborate directly with our carvers on a piece that exists nowhere else in the world."
        breadcrumbs={[{ label: "Custom Artwork" }]}
        image={{ src: "/category/Wooden_Lakshmi_Lifestyle.png", alt: "Custom carved Lakshmi idol" }}
      >
        <div className="flex flex-wrap gap-3">
          <Button href="/custom-artwork/request" variant="white" size="lg" rounded="full" rightIcon={<FiArrowRight className="size-4" />} className="font-bold">
            Start Your Commission
          </Button>
          <Link
            href="/custom-artwork/how-it-works"
            className="inline-flex items-center justify-center rounded-full border border-neutral-700 px-7 py-3.5 text-sm sm:text-base font-bold text-white transition-colors hover:border-neutral-500 hover:bg-neutral-900"
          >
            How It Works
          </Link>
        </div>
        <div className="mt-6 flex items-center gap-2 text-xs text-neutral-400">
          <div className="flex">
            {[...Array(5)].map((_, i) => <FiStar key={i} className="size-3.5 fill-amber-400 text-amber-400" />)}
          </div>
          <span><span className="font-bold text-white">4.9/5</span> from 1,200+ commissions</span>
        </div>
      </PageHero>

      {/* Use cases */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="What We Create" title="Commissions We Love to Carve" description="If it can be carved in wood, our guild can make it. Here's where most journeys begin." />
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {useCases.map((u) => (
              <Link key={u.title} href={u.href ?? "/custom-artwork/request"} className="group overflow-hidden rounded-2xl border border-neutral-200/90 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src={u.image} alt={u.title} fill sizes="(max-width: 640px) 100vw, 25vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="p-5">
                  <h3 className="text-base font-bold text-neutral-900 group-hover:text-amber-800 transition-colors">{u.title}</h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-neutral-600 leading-relaxed">{u.text}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CustomArtworkSection />

      {/* Pricing guide */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Transparent Pricing" title="What Does a Commission Cost?" description="Final quotes depend on size, timber and detail. These ranges are a helpful starting point." align="center" />
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {BUDGET_OPTIONS.map((b, i) => (
              <div key={b.value} className={`rounded-2xl border p-6 ${i === 1 ? "border-neutral-950 bg-neutral-950 text-white shadow-xl" : "border-neutral-200/90 bg-white shadow-xs"}`}>
                <div className="flex items-center justify-between">
                  <span className={`text-[11px] font-bold uppercase tracking-widest ${i === 1 ? "text-amber-400" : "text-amber-900"}`}>{b.label}</span>
                  {i === 1 && <span className="rounded-full bg-amber-400 px-2 py-0.5 text-[10px] font-bold text-neutral-950">Most Popular</span>}
                </div>
                <p className="mt-3 text-xl font-extrabold tracking-tight">{b.range}</p>
                <p className={`mt-1.5 text-xs ${i === 1 ? "text-neutral-400" : "text-neutral-500"}`}>{b.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 sm:py-20 bg-white border-y border-neutral-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="From Our Patrons" title="Stories From Past Commissions" align="center" />
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
            {testimonials.map((t) => (
              <figure key={t.name} className="rounded-2xl border border-neutral-200/80 bg-[#fcfbf9] p-6">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => <FiStar key={i} className="size-3.5 fill-amber-400 text-amber-400" />)}
                </div>
                <blockquote className="mt-3 text-sm leading-relaxed text-neutral-700">&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="mt-4 text-xs">
                  <span className="font-bold text-neutral-900">{t.name}</span>
                  <span className="text-neutral-500"> · {t.place}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Good to Know" title="Commission FAQs" description="Everything you need before you begin." />
            <div className="mt-6 flex flex-col gap-2 text-xs font-bold">
              <Link href="/custom-artwork/guidelines" className="text-amber-900 hover:text-neutral-950">Read Commission Guidelines &rarr;</Link>
              <Link href="/faqs" className="text-amber-900 hover:text-neutral-950">Visit Help Center &rarr;</Link>
            </div>
          </div>
          <div className="lg:col-span-8">
            <FaqAccordion items={faqs} />
          </div>
        </div>
      </section>
    </div>
  );
}
