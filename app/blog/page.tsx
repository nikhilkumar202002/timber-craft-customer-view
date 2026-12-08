import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiClock, FiInstagram } from "react-icons/fi";
import PageHero from "../components/layout/PageHero";
import SectionHeading from "../components/content/SectionHeading";
import BlogCard from "../components/blog/BlogCard";
import Newsletter from "../components/layout/Newsletter";
import { BLOG_POSTS, BLOG_CATEGORIES } from "../data/blogPosts";

export const metadata: Metadata = {
  title: "Journal | TimberCraft - Handcrafted Artisanal Woodwork",
  description: "Woodcarving heritage, timber care guides, hardwood species notes and stories from the TimberCraft studio.",
};

const gallery = [
  { image: "/category/Wooden_Ganesha_Shelf_Display.png", caption: "Ganesha in a Pune living room", by: "@ananya.homes" },
  { image: "/category/Wooden_Lakshmi_Lifestyle.png", caption: "Diwali shrine, Chennai", by: "@the.iyer.house" },
  { image: "/category/Wooden_Elephant_Lifestyle.png", caption: "Entryway elephant, London", by: "@mehta.interiors" },
  { image: "/category/Wooden_Krishna_Lifestyle_Shot.png", caption: "Reading nook Krishna, Delhi", by: "@kavyareads" },
  { image: "/category/Wooden_Chopping_Board_Overhead.png", caption: "Sunday brunch board, Goa", by: "@saltandsunday" },
  { image: "/category/Wooden_Ganesha_Shelf_Display.png", caption: "Office reception, Bengaluru", by: "@studio.nine" },
];

export default function BlogPage() {
  const featured = BLOG_POSTS.find((p) => p.featured) ?? BLOG_POSTS[0];
  const rest = BLOG_POSTS.filter((p) => p.slug !== featured.slug);
  const guides = BLOG_POSTS.filter((p) => p.category === "Care Guides" || p.category === "Timber Guides");

  return (
    <div className="w-full bg-[#fcfbf9]">
      <PageHero
        eyebrow="The TimberCraft Journal"
        title="Stories, Guides & Notes From the Bench"
        description="Heritage, timber science and practical care — written by the artisans who carve every piece."
        breadcrumbs={[{ label: "Journal" }]}
      >
        <div className="flex flex-wrap gap-2">
          {BLOG_CATEGORIES.map((c) => (
            <span key={c} className="rounded-full border border-neutral-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-neutral-700">
              {c}
            </span>
          ))}
        </div>
      </PageHero>

      {/* Featured */}
      <section className="pt-12 sm:pt-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href={`/blog/${featured.slug}`}
            className="group grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-3xl border border-neutral-200/90 bg-white shadow-xs transition-shadow hover:shadow-xl"
          >
            <div className="relative lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:min-h-[420px] overflow-hidden">
              <Image src={featured.image} alt={featured.title} fill priority sizes="(max-width: 1024px) 100vw, 58vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            <div className="lg:col-span-5 flex flex-col justify-center p-6 sm:p-10">
              <span className="w-fit rounded-full bg-amber-100 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-900">Featured · {featured.category}</span>
              <h2 className="mt-4 text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 group-hover:text-amber-800 transition-colors">{featured.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600">{featured.excerpt}</p>
              <div className="mt-5 flex items-center gap-2 text-xs text-neutral-500">
                <span>{featured.author}</span><span>•</span><span>{featured.date}</span><span>•</span>
                <span className="inline-flex items-center gap-1"><FiClock className="size-3" />{featured.readTime}</span>
              </div>
              <span className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-900">
                Read the Story <FiArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* Latest */}
      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Latest" title="From the Journal" />
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {rest.map((post) => <BlogCard key={post.slug} post={post} />)}
          </div>
        </div>
      </section>

      {/* Guides */}
      <section id="guides" className="scroll-mt-24 py-14 sm:py-16 bg-white border-y border-neutral-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Craft Guides"
            title="Care & Timber Guides"
            description="Practical, workshop-tested advice for keeping your hardwood pieces beautiful for generations."
          />
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
            {guides.map((g, i) => (
              <Link key={g.slug} href={`/blog/${g.slug}`} className="group flex items-start gap-4 rounded-2xl border border-neutral-200/80 bg-[#fcfbf9] p-5 transition-all hover:border-neutral-400 hover:shadow-md">
                <span className="text-2xl font-extrabold text-neutral-200 group-hover:text-amber-700/50 transition-colors">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-900">{g.category}</span>
                  <h3 className="mt-0.5 text-sm font-bold text-neutral-900 group-hover:text-amber-800 transition-colors">{g.title}</h3>
                  <p className="mt-1 text-xs text-neutral-500">{g.readTime}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Customer gallery */}
      <section id="gallery" className="scroll-mt-24 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Customer Gallery"
            title="TimberCraft in Your Homes"
            description="Tag #TimberCraftHome on Instagram for a chance to be featured."
            action={
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-2 text-xs font-semibold text-neutral-800 hover:border-neutral-950">
                <FiInstagram className="size-4" /> Follow Us
              </a>
            }
          />
          <div className="mt-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {gallery.map((g, i) => (
              <figure key={i} className="group relative aspect-square overflow-hidden rounded-2xl border border-neutral-200/90">
                <Image src={g.image} alt={g.caption} fill sizes="(max-width: 768px) 50vw, 16vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-3 text-white opacity-0 transition-opacity group-hover:opacity-100">
                  <span className="block text-[11px] font-semibold leading-tight">{g.caption}</span>
                  <span className="block text-[10px] text-amber-300">{g.by}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <Newsletter />
    </div>
  );
}
