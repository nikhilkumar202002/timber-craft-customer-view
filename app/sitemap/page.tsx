import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "../components/layout/PageHero";
import { CATEGORIES, PRIMARY_CATEGORY_SLUGS } from "../data/categories";
import { COLLECTIONS } from "../data/collections";
import { BLOG_POSTS } from "../data/blogPosts";

export const metadata: Metadata = {
  title: "Sitemap | TimberCraft",
  description: "Every page on the TimberCraft website, in one place.",
};

const groups: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Shop",
    links: [
      { label: "All Products", href: "/shop" },
      { label: "Best Sellers", href: "/shop/best-sellers" },
      { label: "New Arrivals", href: "/shop/new-arrivals" },
      { label: "All Categories", href: "/categories" },
      { label: "All Collections", href: "/collections" },
      { label: "Wishlist", href: "/wishlist" },
      { label: "Cart", href: "/cart" },
    ],
  },
  {
    title: "Categories",
    links: PRIMARY_CATEGORY_SLUGS.map((slug) => {
      const c = CATEGORIES.find((x) => x.slug === slug)!;
      return { label: c.name, href: `/categories/${c.slug}` };
    }),
  },
  { title: "Collections", links: COLLECTIONS.map((c) => ({ label: c.name, href: `/collections/${c.slug}` })) },
  {
    title: "Custom Artwork",
    links: [
      { label: "Custom Artwork", href: "/custom-artwork" },
      { label: "Request a Commission", href: "/custom-artwork/request" },
      { label: "How It Works", href: "/custom-artwork/how-it-works" },
      { label: "Corporate Orders", href: "/custom-artwork/corporate" },
      { label: "Commission Guidelines", href: "/custom-artwork/guidelines" },
    ],
  },
  {
    title: "Our Story",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Craftsmanship", href: "/craftsmanship" },
      { label: "Master Artisans", href: "/about#artisans" },
      { label: "Environmental Pledge", href: "/craftsmanship#sustainability" },
      { label: "Careers", href: "/careers" },
    ],
  },
  { title: "Journal", links: [{ label: "All Articles", href: "/blog" }, ...BLOG_POSTS.map((p) => ({ label: p.title, href: `/blog/${p.slug}` }))] },
  {
    title: "Customer Care",
    links: [
      { label: "Contact Us", href: "/contact" },
      { label: "FAQs & Help Center", href: "/faqs" },
      { label: "Track Your Order", href: "/track-order" },
      { label: "Shipping & Delivery", href: "/shipping" },
      { label: "Returns & Exchanges", href: "/returns" },
      { label: "Payment Information", href: "/payment-info" },
    ],
  },
  {
    title: "Account & Legal",
    links: [
      { label: "Sign In", href: "/login" },
      { label: "Create Account", href: "/register" },
      { label: "My Account", href: "/account" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Refund Policy", href: "/refund-policy" },
    ],
  },
];

export default function SitemapPage() {
  return (
    <div className="w-full bg-[#fcfbf9] pb-20">
      <PageHero eyebrow="Navigate" title="Sitemap" description="Every page on TimberCraft, in one place." breadcrumbs={[{ label: "Sitemap" }]} />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {groups.map((g) => (
          <section key={g.title} className="rounded-2xl border border-neutral-200/90 bg-white p-6 shadow-xs">
            <h2 className="text-xs font-bold uppercase tracking-widest text-neutral-900 flex items-center gap-2">
              {g.title}
              <span className="size-1 rounded-full bg-amber-500" />
            </h2>
            <ul className="mt-4 space-y-2">
              {g.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-neutral-600 transition-colors hover:text-amber-800">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
