import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import PageHero from "../components/layout/PageHero";
import CtaBanner from "../components/content/CtaBanner";
import { COLLECTIONS } from "../data/collections";

export const metadata: Metadata = {
  title: "Collections | TimberCraft - Handcrafted Artisanal Woodwork",
  description: "Curated themes of hand-carved idols, heritage art, limited editions and custom creations.",
};

export default function CollectionsPage() {
  const [hero, ...others] = COLLECTIONS;

  return (
    <div className="w-full bg-[#fcfbf9]">
      <PageHero
        eyebrow="Curated Collections"
        title="Stories Told in Timber"
        description="Thoughtfully grouped themes — from sacred iconography to numbered rare-wood releases — to help you find the piece that speaks to you."
        breadcrumbs={[{ label: "Collections" }]}
      />

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          {/* Lead collection */}
          <Link href={`/collections/${hero.slug}`} className="group relative block overflow-hidden rounded-3xl border border-neutral-200/90 shadow-xs">
            <div className="relative aspect-[16/10] sm:aspect-[21/9]">
              <Image src={hero.image} alt={hero.name} fill priority sizes="100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-transparent" />
            </div>
            <div className="absolute inset-0 flex flex-col justify-end sm:justify-center p-6 sm:p-12 max-w-xl text-white">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-400">{hero.tagline}</span>
              <h2 className="mt-2 text-2xl sm:text-4xl font-extrabold tracking-tight">{hero.name}</h2>
              <p className="mt-2 text-sm text-neutral-300">{hero.description}</p>
              <span className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold text-neutral-950">
                Explore {hero.pieces} Pieces <FiArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {others.map((c) => (
              <Link
                key={c.slug}
                href={`/collections/${c.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-neutral-200/90 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100">
                  <Image src={c.image} alt={c.name} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <span className="absolute top-3 left-3 rounded-full bg-neutral-950/85 backdrop-blur-md px-3 py-1 text-[10px] font-semibold text-white border border-white/10">
                    {c.pieces} Pieces
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-amber-900">{c.tagline}</span>
                  <h3 className="mt-1 text-lg font-bold text-neutral-900 group-hover:text-amber-800 transition-colors">{c.name}</h3>
                  <p className="mt-1.5 flex-1 text-xs sm:text-sm text-neutral-600 leading-relaxed">{c.description}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-neutral-900">
                    View Collection <FiArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrow="Don't See It Here?"
        title="We'll Carve It Just for You"
        description="Every collection began with a single commission. Tell us what you have in mind and our master carvers will bring it to life."
      />
    </div>
  );
}
