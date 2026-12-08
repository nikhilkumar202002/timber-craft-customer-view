import type { Metadata } from "next";
import Link from "next/link";
import { FiMail, FiPhone, FiMapPin, FiClock, FiArrowRight } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa6";
import PageHero from "../components/layout/PageHero";
import ContactForm from "../components/contact/ContactForm";
import FaqAccordion from "../components/content/FaqAccordion";
import { FAQ_GROUPS } from "../data/faqs";

export const metadata: Metadata = {
  title: "Contact Us | TimberCraft - Handcrafted Artisanal Woodwork",
  description: "Questions about an order, a custom commission or caring for your carving? Our studio team is here to help.",
};

const channels = [
  { icon: FiMail, label: "Email Inquiry", value: "care@timbercraft.com", href: "mailto:care@timbercraft.com", note: "Replies within 1 business day" },
  { icon: FiPhone, label: "Phone Support", value: "+1 (800) 248-WOOD (9663)", href: "tel:+18002489663", note: "Mon – Sat, 9 AM – 7 PM" },
  { icon: FaWhatsapp, label: "WhatsApp", value: "Chat with a Master Carver", href: "https://wa.me/919876543210", note: "Quick questions & photos" },
  { icon: FiMapPin, label: "Workshop & Studio", value: "Artisan Woodcraft District, Suite 104", note: "Visits by appointment" },
];

export default function ContactPage() {
  const quickFaqs = FAQ_GROUPS.flatMap((g) => g.items).slice(0, 4);

  return (
    <div className="w-full bg-[#fcfbf9] pb-20">
      <PageHero
        eyebrow="Get in Touch"
        title="We'd Love to Hear From You"
        description="Whether it's an order update, a custom commission or advice on caring for an heirloom, our studio team and master carvers are here to help."
        breadcrumbs={[{ label: "Contact Us" }]}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Channels */}
          <aside className="lg:col-span-4 space-y-4">
            {channels.map((c) => {
              const Icon = c.icon;
              const content = (
                <>
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-amber-50 border border-amber-200/60 text-amber-800 transition-colors group-hover:bg-neutral-950 group-hover:border-neutral-950 group-hover:text-amber-400">
                    <Icon className="size-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-neutral-500">{c.label}</span>
                    <span className="block text-sm font-bold text-neutral-900 break-words">{c.value}</span>
                    <span className="block text-[11px] text-neutral-500 mt-0.5">{c.note}</span>
                  </div>
                </>
              );
              const cls = "group flex items-start gap-4 rounded-2xl border border-neutral-200/90 bg-white p-5 shadow-xs transition-all hover:border-neutral-400 hover:shadow-md";
              return c.href ? (
                <a key={c.label} href={c.href} className={cls} {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  {content}
                </a>
              ) : (
                <div key={c.label} className={cls}>{content}</div>
              );
            })}

            <div className="rounded-2xl border border-neutral-900 bg-black p-5 text-white">
              <div className="flex items-center gap-2 text-amber-400">
                <FiClock className="size-4" />
                <span className="text-xs font-bold uppercase tracking-widest">Studio Timings</span>
              </div>
              <dl className="mt-3 space-y-1.5 text-xs">
                <div className="flex justify-between"><dt className="text-neutral-400">Mon – Fri</dt><dd className="font-semibold">9:00 AM – 7:00 PM</dd></div>
                <div className="flex justify-between"><dt className="text-neutral-400">Saturday</dt><dd className="font-semibold">10:00 AM – 5:00 PM</dd></div>
                <div className="flex justify-between"><dt className="text-neutral-400">Sunday</dt><dd className="font-semibold text-neutral-500">Closed</dd></div>
              </dl>
            </div>
          </aside>

          {/* Form */}
          <section className="lg:col-span-8 rounded-3xl border border-neutral-200/90 bg-white p-6 sm:p-8 shadow-xs">
            <h2 className="text-xl sm:text-2xl font-bold text-neutral-900">Send Us a Message</h2>
            <p className="mt-1 mb-6 text-sm text-neutral-600">
              Planning a custom piece?{" "}
              <Link href="/custom-artwork/request" className="font-semibold text-amber-900 underline underline-offset-2 hover:text-neutral-950">
                Use the commission form
              </Link>{" "}
              for a faster quote.
            </p>
            <ContactForm />
          </section>
        </div>

        {/* FAQ teaser */}
        <section className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-900">Quick Answers</span>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900">Frequently Asked</h2>
            <p className="mt-2 text-sm text-neutral-600">The questions we hear most often — answered.</p>
            <Link href="/faqs" className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-900 underline decoration-neutral-300 underline-offset-4 hover:decoration-neutral-950 hover:text-amber-800">
              Visit Help Center <FiArrowRight className="size-3.5" />
            </Link>
          </div>
          <div className="lg:col-span-8">
            <FaqAccordion items={quickFaqs} />
          </div>
        </section>
      </div>
    </div>
  );
}
