import type { Metadata } from "next";
import { FiMapPin, FiClock, FiArrowRight, FiHeart, FiBookOpen, FiSun, FiUsers } from "react-icons/fi";
import PageHero from "../components/layout/PageHero";
import SectionHeading from "../components/content/SectionHeading";

export const metadata: Metadata = {
  title: "Workshop Careers | TimberCraft",
  description: "Join our guild of master carvers, apprentices and studio team.",
};

const perks = [
  { icon: FiBookOpen, title: "Paid Apprenticeships", text: "Learn under master carvers with a monthly stipend and tools provided." },
  { icon: FiHeart, title: "Health Cover", text: "Family health insurance for every team member from day one." },
  { icon: FiSun, title: "Daylight Studio", text: "A bright, ventilated, dust-extracted workshop designed for craft." },
  { icon: FiUsers, title: "Profit Sharing", text: "Every artisan shares in the studio's annual profits." },
];

const roles = [
  { title: "Apprentice Woodcarver", team: "Carving Studio", location: "Mysuru", type: "Full-time · Apprenticeship" },
  { title: "Senior Relief Carver", team: "Carving Studio", location: "Mysuru", type: "Full-time" },
  { title: "Finishing & Gilding Specialist", team: "Finishing", location: "Mysuru", type: "Full-time" },
  { title: "Commission Design Consultant", team: "Customer Experience", location: "Bengaluru / Remote", type: "Full-time" },
  { title: "Packing & Dispatch Associate", team: "Operations", location: "Mysuru", type: "Full-time" },
];

export default function CareersPage() {
  return (
    <div className="w-full bg-[#fcfbf9] pb-20">
      <PageHero
        eyebrow="Workshop Careers"
        title="Carve a Career That Lasts Generations"
        description="We're a guild of carvers, finishers and makers keeping a centuries-old craft alive. If you love wood and patient work, there's a bench for you."
        breadcrumbs={[{ label: "Our Story", href: "/about" }, { label: "Careers" }]}
        image={{ src: "/category/Wooden_Elephant_Lifestyle.png", alt: "Hand-carved wooden elephant from our studio" }}
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Why TimberCraft" title="Life at the Workshop" align="center" />
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {perks.map((p) => {
              const Icon = p.icon;
              return (
                <div key={p.title} className="rounded-2xl border border-neutral-200/80 bg-white p-6 shadow-xs">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-amber-50 border border-amber-200/60 text-amber-800">
                    <Icon className="size-5" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-neutral-900">{p.title}</h3>
                  <p className="mt-2 text-xs sm:text-sm text-neutral-600 leading-relaxed">{p.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={`${roles.length} Open Roles`} title="Join the Guild" />
        <ul className="mt-8 divide-y divide-neutral-200/80 rounded-2xl border border-neutral-200/90 bg-white shadow-xs">
          {roles.map((r) => (
            <li key={r.title}>
              <a
                href={`mailto:careers@timbercraft.com?subject=${encodeURIComponent(`Application: ${r.title}`)}`}
                className="group flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 sm:px-6 py-5 transition-colors hover:bg-neutral-50"
              >
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-amber-900">{r.team}</span>
                  <h3 className="text-base font-bold text-neutral-900 group-hover:text-amber-800 transition-colors">{r.title}</h3>
                  <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-neutral-500">
                    <span className="inline-flex items-center gap-1"><FiMapPin className="size-3.5" />{r.location}</span>
                    <span className="inline-flex items-center gap-1"><FiClock className="size-3.5" />{r.type}</span>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-neutral-900">
                  Apply <FiArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-center text-sm text-neutral-600">
          Don&apos;t see your role? Write to{" "}
          <a href="mailto:careers@timbercraft.com" className="font-semibold text-amber-900 underline underline-offset-2">careers@timbercraft.com</a>{" "}
          with your portfolio.
        </p>
      </section>
    </div>
  );
}
