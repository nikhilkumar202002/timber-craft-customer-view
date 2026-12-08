import type { Metadata } from "next";
import Image from "next/image";
import { FiAward, FiHeart, FiFeather, FiGlobe, FiStar } from "react-icons/fi";
import PageHero from "../components/layout/PageHero";
import SectionHeading from "../components/content/SectionHeading";
import CtaBanner from "../components/content/CtaBanner";
import Button from "../components/ui/Button";

export const metadata: Metadata = {
  title: "About Us | TimberCraft - Handcrafted Artisanal Woodwork",
  description:
    "Three generations of master woodcarvers preserving India's sacred carving traditions in solid, sustainably sourced hardwood.",
};

const stats = [
  { value: "25+", label: "Years of Heritage" },
  { value: "40", label: "Master Artisans" },
  { value: "25,000+", label: "Heirloom Pieces" },
  { value: "40+", label: "Countries Delivered" },
];

const values = [
  { icon: FiFeather, title: "Patience Over Speed", text: "No CNC, no shortcuts. A single idol can take six weeks of hand-carving — and we wouldn't have it any other way." },
  { icon: FiAward, title: "Honest Materials", text: "Only seasoned solid hardwoods, natural waxes and oils. What you see on the surface runs all the way through." },
  { icon: FiHeart, title: "Craft With Reverence", text: "Sacred pieces are carved to traditional proportions and treated with the respect they deserve at every stage." },
  { icon: FiGlobe, title: "Care for the Forest", text: "FSC®-certified and reclaimed timber only, with ten saplings planted for every log we carve." },
];

const timeline = [
  { year: "1999", title: "A Single Bench", text: "Our founder, master carver Raghavan Achari, opens a small workshop carving temple ornaments in Mysuru." },
  { year: "2008", title: "The Guild Forms", text: "Artisans from three carving lineages join the studio, bringing distinct regional styles under one roof." },
  { year: "2016", title: "Apprenticeship Program", text: "We launch paid apprenticeships so traditional knowledge passes to a new generation of carvers." },
  { year: "2021", title: "TimberCraft Online", text: "Our pieces reach homes across India and abroad, each still carved, finished and inspected by hand." },
  { year: "2026", title: "The Next Chapter", text: "A new zero-waste studio and an expanded custom commissions team, serving patrons in over 40 countries." },
];

export const artisans = [
  { name: "Raghavan Achari", role: "Founder & Master Carver", years: "38 years", speciality: "Sacred iconography", image: "/category/Wooden_Ganesha_Shelf_Display.png" },
  { name: "Meenakshi Vishwakarma", role: "Lead Relief Artist", years: "21 years", speciality: "Wall panels & murals", image: "/category/Wooden_Krishna_Lifestyle_Shot.png" },
  { name: "Imran Qureshi", role: "Joinery Master", years: "26 years", speciality: "Traditional joinery", image: "/category/Wooden_Elephant_Lifestyle.png" },
  { name: "Lakshmi Gudigar", role: "Finishing Specialist", years: "15 years", speciality: "Gold leaf & natural oils", image: "/category/Wooden_Lakshmi_Lifestyle.png" },
];

export default function AboutPage() {
  return (
    <div className="w-full bg-[#fcfbf9]">
      <PageHero
        eyebrow="Our Story"
        title="Three Generations of Carving, One Bench at a Time"
        description="TimberCraft began as a single workbench in Mysuru. Today, forty master artisans carry forward India's sacred woodcarving traditions — shaping seasoned hardwood into heirlooms meant to outlive us all."
        breadcrumbs={[{ label: "Our Story", href: "/about" }, { label: "About Us" }]}
        image={{ src: "/category/Wooden_Krishna_Lifestyle_Shot.png", alt: "Hand-carved Krishna sculpture in the TimberCraft studio" }}
      >
        <div className="flex flex-wrap gap-3">
          <Button href="/craftsmanship" variant="primary" size="md" rounded="full">Our Craftsmanship</Button>
          <Button href="/shop" variant="secondary" size="md" rounded="full">Explore the Shop</Button>
        </div>
      </PageHero>

      {/* Stats */}
      <section className="border-b border-neutral-200/80 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s) => (
            <div key={s.label} className="text-center lg:text-left">
              <span className="block text-3xl sm:text-4xl font-extrabold tracking-tight text-neutral-950">{s.value}</span>
              <span className="text-xs font-medium text-neutral-500">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Story */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-neutral-200/90 shadow-xl">
              <Image src="/category/Wooden_Ganesha_Shelf_Display.png" alt="Teak Ganesha idol on a shelf" fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" />
            </div>
            <div className="absolute -bottom-5 -right-2 sm:-right-4 rounded-2xl border border-neutral-200/80 bg-white/95 p-4 sm:p-5 shadow-xl backdrop-blur-md max-w-[250px]">
              <div className="flex items-center gap-1 mb-1.5">
                {[...Array(5)].map((_, i) => (
                  <FiStar key={i} className="size-3.5 fill-amber-400 text-amber-400" />
                ))}
                <span className="ml-1 text-xs font-bold text-neutral-900">4.9 / 5.0</span>
              </div>
              <p className="text-sm font-bold text-neutral-950 leading-tight">Trusted by 18,000+ patrons</p>
            </div>
          </div>
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Where It Began"
              title="Wood Remembers Every Cut. So Do We."
            />
            <div className="mt-5 space-y-4 text-sm sm:text-base leading-relaxed text-neutral-600">
              <p>
                Our founder learned to carve at his grandfather&apos;s side, shaping temple ornaments from teak offcuts. The lesson he carried into TimberCraft was simple: the wood will tell you what it wants to become — if you&apos;re patient enough to listen.
              </p>
              <p>
                That patience still defines us. We season our timber naturally for up to two years. We carve every face, finger and flourish by hand. And we finish only with beeswax, plant oils and genuine gold leaf — never synthetic lacquers.
              </p>
              <p>
                The result is work that feels alive in the hand and grows more beautiful with age: a sacred idol for the family shrine, an award that means something, a gift that will be passed down.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 sm:py-20 bg-white border-y border-neutral-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="What We Stand For" title="Our Guiding Principles" align="center" />
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v) => {
              const Icon = v.icon;
              return (
                <div key={v.title} className="group rounded-2xl border border-neutral-200/80 bg-[#fcfbf9] p-6 transition-all duration-300 hover:border-neutral-400 hover:shadow-md">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-amber-50 border border-amber-200/60 text-amber-800 transition-colors group-hover:bg-neutral-950 group-hover:border-neutral-950 group-hover:text-amber-400">
                    <Icon className="size-5" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-neutral-900">{v.title}</h3>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-neutral-600">{v.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Our Journey" title="Milestones Along the Grain" align="center" />
          <ol className="mt-12 relative border-l-2 border-neutral-200 ml-3 space-y-10">
            {timeline.map((t) => (
              <li key={t.year} className="relative pl-8">
                <span className="absolute -left-[9px] top-1 size-4 rounded-full border-4 border-[#fcfbf9] bg-amber-700" />
                <span className="text-xs font-extrabold uppercase tracking-widest text-amber-800">{t.year}</span>
                <h3 className="mt-1 text-lg font-bold text-neutral-900">{t.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-neutral-600">{t.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Artisans */}
      <section id="artisans" className="scroll-mt-24 py-16 sm:py-20 bg-black">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="The Hands Behind the Work"
            title="Meet Our Master Artisans"
            description="Every piece is signed by the carver who made it. These are a few of the people whose names you'll find on yours."
            tone="dark"
          />
          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {artisans.map((a) => (
              <article key={a.name} className="group overflow-hidden rounded-2xl border border-neutral-900 bg-neutral-950">
                <div className="relative aspect-square overflow-hidden">
                  <Image src={a.image} alt={`Work by ${a.name}`} fill sizes="(max-width: 1024px) 50vw, 25vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <span className="absolute top-3 left-3 rounded-full bg-neutral-950/85 px-2.5 py-0.5 text-[10px] font-semibold text-amber-400 border border-white/10">
                    {a.years}
                  </span>
                </div>
                <div className="p-4 sm:p-5">
                  <h3 className="text-sm sm:text-base font-bold text-white">{a.name}</h3>
                  <p className="text-xs text-amber-400/90 mt-0.5">{a.role}</p>
                  <p className="text-[11px] text-neutral-400 mt-2">{a.speciality}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrow="Work With Our Guild"
        title="Commission a Piece From Our Masters"
        description="Bring us a photograph, a sketch or simply an idea. We'll guide you through timber, size and detail — and keep you close to the bench as it takes shape."
      />
    </div>
  );
}
