import type { Metadata } from "next";
import Image from "next/image";
import { FiCheckCircle, FiDroplet, FiFeather, FiSun } from "react-icons/fi";
import PageHero from "../components/layout/PageHero";
import SectionHeading from "../components/content/SectionHeading";
import CraftsmanshipSection from "../components/home/CraftsmanshipSection";
import CtaBanner from "../components/content/CtaBanner";
import Button from "../components/ui/Button";

export const metadata: Metadata = {
  title: "Craftsmanship | TimberCraft - Handcrafted Artisanal Woodwork",
  description:
    "Natural seasoning, hand-carving, traditional joinery and botanical finishes — how every TimberCraft piece is made.",
};

const species = [
  { name: "Burma Teak", origin: "Certified plantations", hardness: 4, grain: "Straight, golden", bestFor: "Idols, daily-use pieces", image: "/category/Wooden_Ganesha_Shelf_Display.png" },
  { name: "Rosewood (Sheesham)", origin: "Central India", hardness: 5, grain: "Dense, dark streaks", bestFor: "Animals, wall reliefs", image: "/category/Wooden_Elephant_Lifestyle.png" },
  { name: "Sandalwood", origin: "Licensed sources", hardness: 3, grain: "Fine, fragrant", bestFor: "Small sacred pieces", image: "/category/Wooden_Lakshmi_Lifestyle.png" },
  { name: "Black Walnut", origin: "Imported, FSC®", hardness: 3, grain: "Rich, chocolate", bestFor: "Boards & homeware", image: "/category/Wooden_Chopping_Board_Overhead.png" },
];

const joints = [
  { name: "Mortise & Tenon", text: "The backbone of our bases and frames — a tenon glued and pegged into a cut mortise for centuries of strength." },
  { name: "Hand-Cut Dovetails", text: "Interlocking tails and pins on boxes and drawers; no metal fasteners, just geometry and fit." },
  { name: "Floating Panels", text: "Wall reliefs are set in grooves that let the timber breathe with the seasons instead of cracking." },
  { name: "Wooden Dowels", text: "Multi-part sculptures are joined with seasoned dowels of the same species for invisible, movement-matched joints." },
];

const finishes = [
  { icon: FiDroplet, name: "Natural Antique Wax", text: "Beeswax and carnauba, hand-rubbed for a soft, tactile sheen." },
  { icon: FiSun, name: "24K Gold Leaf", text: "Genuine gold leaf laid by hand over a traditional gesso ground." },
  { icon: FiFeather, name: "Hand-Rubbed Matte", text: "Low-sheen protection that keeps the timber's natural colour." },
  { icon: FiCheckCircle, name: "Food-Grade Mineral Oil", text: "Safe for boards and serveware — replenished in seconds at home." },
];

export default function CraftsmanshipPage() {
  return (
    <div className="w-full bg-[#fcfbf9]">
      <PageHero
        eyebrow="Craftsmanship"
        title="Made Slowly. Made by Hand. Made to Last."
        description="From the forest floor to your family shrine, every TimberCraft piece follows an unhurried path — natural seasoning, hand-carving with over sixty chisels, traditional joinery and botanical finishes."
        breadcrumbs={[{ label: "Our Story", href: "/about" }, { label: "Craftsmanship" }]}
        image={{ src: "/category/Wooden_Elephant_Lifestyle.png", alt: "Hand-carved rosewood elephant" }}
      >
        <Button href="/custom-artwork/request" variant="primary" size="md" rounded="full">
          Commission a Piece
        </Button>
      </PageHero>

      <CraftsmanshipSection />

      {/* Timber species */}
      <section id="species" className="scroll-mt-24 py-16 sm:py-20 bg-white border-y border-neutral-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Timbers"
            title="Hardwoods We Trust"
            description="Each species carves, ages and smells differently. We match the wood to the work — never the other way around."
          />
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {species.map((s) => (
              <article key={s.name} className="overflow-hidden rounded-2xl border border-neutral-200/90 bg-[#fcfbf9] shadow-xs">
                <div className="relative aspect-[4/3]">
                  <Image src={s.image} alt={`${s.name} carving`} fill sizes="(max-width: 640px) 100vw, 25vw" className="object-cover" />
                </div>
                <div className="p-5">
                  <h3 className="text-base font-bold text-neutral-900">{s.name}</h3>
                  <dl className="mt-3 space-y-1.5 text-xs">
                    <div className="flex justify-between gap-2"><dt className="text-neutral-500">Origin</dt><dd className="font-semibold text-neutral-800 text-right">{s.origin}</dd></div>
                    <div className="flex justify-between gap-2"><dt className="text-neutral-500">Grain</dt><dd className="font-semibold text-neutral-800 text-right">{s.grain}</dd></div>
                    <div className="flex justify-between gap-2"><dt className="text-neutral-500">Best for</dt><dd className="font-semibold text-neutral-800 text-right">{s.bestFor}</dd></div>
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-neutral-500">Hardness</dt>
                      <dd className="flex gap-1" aria-label={`${s.hardness} out of 5`}>
                        {[1, 2, 3, 4, 5].map((n) => (
                          <span key={n} className={`h-1.5 w-4 rounded-full ${n <= s.hardness ? "bg-amber-700" : "bg-neutral-200"}`} />
                        ))}
                      </dd>
                    </div>
                  </dl>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Joinery */}
      <section id="joinery" className="scroll-mt-24 py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Traditional Joinery"
              title="No Screws. No Nails. Just Wood."
              description="Our bases, frames and multi-part sculptures are held together the way master carpenters have always done it — with precisely cut timber joints designed to move with the seasons."
            />
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {joints.map((j, i) => (
              <div key={j.name} className="rounded-2xl border border-neutral-200/80 bg-white p-5 shadow-xs">
                <span className="text-xs font-extrabold text-amber-800">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-1 text-sm sm:text-base font-bold text-neutral-900">{j.name}</h3>
                <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-neutral-600">{j.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Finishes */}
      <section className="py-16 sm:py-20 bg-black">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Natural Finishes" title="Protected by Nature, Polished by Hand" align="center" tone="dark" />
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {finishes.map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.name} className="rounded-2xl border border-neutral-900 bg-neutral-950 p-6">
                  <div className="flex size-11 items-center justify-center rounded-xl border border-neutral-800 bg-neutral-900 text-amber-400">
                    <Icon className="size-5" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-white">{f.name}</h3>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-neutral-400">{f.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Sustainability */}
      <section id="sustainability" className="scroll-mt-24 py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-neutral-200/90 shadow-xl">
            <Image src="/category/Wooden_Chopping_Board_Overhead.png" alt="Walnut board made from sustainably sourced timber" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
          </div>
          <div>
            <SectionHeading
              eyebrow="Environmental Pledge"
              title="Every Log Replaced Ten Times Over"
              description="Beautiful carving should never cost the forest. These commitments are audited every year."
            />
            <ul className="mt-6 space-y-3">
              {[
                "100% FSC®-certified or verified reclaimed timber",
                "10 saplings planted with forestry partners for every log carved",
                "Zero-waste studio: offcuts become small goods, sawdust is composted",
                "Solar-powered seasoning sheds and dust extraction",
                "Plastic-free packaging — reusable wooden crates and paper fill",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-neutral-700">
                  <FiCheckCircle className="size-4.5 text-amber-700 mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
