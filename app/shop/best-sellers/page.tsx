import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  FiArrowLeft,
  FiStar,
  FiAward,
  FiShield,
  FiPackage,
  FiRefreshCw,
  FiCheckCircle,
  FiEdit3,
} from "react-icons/fi";
import { PRODUCTS_CATALOG } from "../../products/[slug]/page";
import BestSellersCatalog, {
  BestSellersHeroCta,
  RankedProduct,
} from "../../components/products/BestSellersCatalog";
import Button from "../../components/ui/Button";

export const metadata: Metadata = {
  title: "Best Sellers | TimberCraft - Handcrafted Artisanal Woodwork",
  description:
    "Our most-loved hand-carved wooden idols, sculptures, wall art and heirloom decor — ranked by customer reviews and ratings.",
};

const FALLBACK_IMAGE = "/category/Wooden_Ganesha_Shelf_Display.png";

/** Rank products by popularity: review volume first, rating as tie-breaker. */
function getRankedBestSellers(): RankedProduct[] {
  return Object.values(PRODUCTS_CATALOG)
    .sort(
      (a, b) =>
        b.reviewsCount * b.rating - a.reviewsCount * a.rating ||
        b.rating - a.rating
    )
    .map((product, idx) => ({
      id: product.id,
      name: product.name,
      category: product.category,
      slug: product.slug,
      price: product.price,
      originalPrice: product.originalPrice,
      rating: product.rating,
      reviewsCount: product.reviewsCount,
      image: product.images[0]?.url || FALLBACK_IMAGE,
      badge: product.badge,
      rank: idx + 1,
    }));
}

const trustPillars = [
  {
    icon: <FiAward className="size-5" />,
    title: "Artisan Hand-Carved",
    text: "Every best seller is sculpted by master craftsmen.",
  },
  {
    icon: <FiShield className="size-5" />,
    title: "100% Solid Hardwood",
    text: "Seasoned teak, rosewood & walnut — zero MDF.",
  },
  {
    icon: <FiPackage className="size-5" />,
    title: "Insured Safe Transit",
    text: "Crated and shock-proofed for zero-damage delivery.",
  },
  {
    icon: <FiRefreshCw className="size-5" />,
    title: "Easy 7-Day Returns",
    text: "Not in love? Return it hassle-free within a week.",
  },
];

export default function BestSellersPage() {
  const products = getRankedBestSellers();
  const topPick = products[0];

  const totalReviews = products.reduce((sum, p) => sum + p.reviewsCount, 0);
  const avgRating =
    products.reduce((sum, p) => sum + p.rating, 0) / (products.length || 1);

  return (
    <div className="w-full bg-[#fcfbf9] min-h-screen">
      {/* =========================================================
          HERO BANNER (DARK, MATCHES CUSTOM ARTWORK SECTION)
         ========================================================= */}
      <section className="relative w-full overflow-hidden bg-black text-white border-b border-neutral-900">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex items-center gap-2 text-xs font-semibold text-neutral-400"
          >
            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <FiArrowLeft className="size-3.5" />
              <span>Shop Catalog</span>
            </Link>
            <span>/</span>
            <span className="text-white font-bold">Best Sellers</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Copy */}
            <div className="lg:col-span-7 text-left">
              <div className="inline-flex items-center gap-2 rounded-full bg-amber-500/10 border border-amber-500/30 px-3.5 py-1 w-fit mb-4">
                <span className="size-1.5 rounded-full bg-amber-400" />
                <span className="text-[11px] font-bold uppercase tracking-widest text-amber-300">
                  Customer Favourites
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
                Our Best-Selling
                <br className="hidden sm:inline" /> Handcrafted Heirlooms
              </h1>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-neutral-400 max-w-xl">
                The sacred idols, sculptures and timber treasures our patrons
                return to again and again — ranked by the people who brought
                them home.
              </p>

              {/* Metrics */}
              <div className="mt-8 grid grid-cols-3 gap-6 max-w-md">
                <div>
                  <span className="block text-2xl font-extrabold tracking-tight">
                    {products.length}
                  </span>
                  <span className="text-[11px] font-medium text-neutral-500">
                    Ranked Pieces
                  </span>
                </div>
                <div>
                  <span className="flex items-center gap-1 text-2xl font-extrabold tracking-tight">
                    {avgRating.toFixed(1)}
                    <FiStar className="size-4 fill-amber-400 text-amber-400" />
                  </span>
                  <span className="text-[11px] font-medium text-neutral-500">
                    Average Rating
                  </span>
                </div>
                <div>
                  <span className="block text-2xl font-extrabold tracking-tight">
                    {totalReviews}+
                  </span>
                  <span className="text-[11px] font-medium text-neutral-500">
                    Verified Reviews
                  </span>
                </div>
              </div>

              <div className="mt-8">
                <BestSellersHeroCta />
              </div>
            </div>

            {/* Right: #1 Best Seller Showcase */}
            {topPick && (
              <div className="lg:col-span-5 relative">
                <Link
                  href={`/products/${topPick.slug}`}
                  className="group relative block aspect-[4/5] w-full overflow-hidden rounded-3xl border border-neutral-800 bg-neutral-950 shadow-2xl"
                >
                  <Image
                    src={topPick.image}
                    alt={topPick.name}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                  <div className="absolute top-4 left-4 rounded-full bg-amber-500 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-neutral-950 shadow-md">
                    #1 Best Seller
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <span className="text-[11px] font-medium uppercase tracking-wider text-amber-300/90">
                      {topPick.category}
                    </span>
                    <p className="mt-1 text-lg sm:text-xl font-bold leading-snug text-white group-hover:text-amber-200 transition-colors">
                      {topPick.name}
                    </p>
                  </div>
                </Link>

                {/* Floating review card */}
                <div className="absolute -bottom-5 -left-2 sm:-left-5 z-10 rounded-2xl border border-neutral-200/80 bg-white/95 p-4 shadow-xl backdrop-blur-md max-w-[230px] text-neutral-900">
                  <div className="flex items-center gap-0.5 mb-1">
                    {[...Array(5)].map((_, i) => (
                      <FiStar
                        key={i}
                        className="size-3.5 fill-amber-400 text-amber-400"
                      />
                    ))}
                    <span className="ml-1 text-xs font-bold">
                      {topPick.rating.toFixed(1)}
                    </span>
                  </div>
                  <p className="text-sm font-bold leading-tight">
                    Loved by {topPick.reviewsCount}+ patrons
                  </p>
                  <p className="text-[11px] text-neutral-500 mt-0.5">
                    Our most-reviewed piece this season
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* =========================================================
          TRUST STRIP
         ========================================================= */}
      <section className="border-b border-neutral-200/80 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {trustPillars.map((pillar) => (
              <div key={pillar.title} className="group flex items-start gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 border border-amber-200/60 text-amber-800 transition-colors group-hover:bg-neutral-950 group-hover:border-neutral-950 group-hover:text-amber-400">
                  {pillar.icon}
                </div>
                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-neutral-900">
                    {pillar.title}
                  </h3>
                  <p className="mt-0.5 text-[11px] sm:text-xs text-neutral-500 leading-snug">
                    {pillar.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          PODIUM + RANKED CATALOG
         ========================================================= */}
      <div
        id="best-seller-list"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 sm:pt-16 pb-16 scroll-mt-24"
      >
        <BestSellersCatalog products={products} />
      </div>

      {/* =========================================================
          CUSTOM COMMISSION CTA
         ========================================================= */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20">
        <div className="overflow-hidden rounded-3xl border border-neutral-900 bg-neutral-950 p-8 sm:p-10 lg:p-12 text-white">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4 text-left">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                Love a Best Seller, Want It Yours?
              </span>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold">
                Personalise Any Piece With a Custom Commission
              </h2>
              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed max-w-xl">
                Choose a different timber, size, finish or engraving — our
                master carvers will adapt any best seller to your vision.
              </p>
              <div className="pt-1 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-neutral-300">
                <span className="flex items-center gap-1.5">
                  <FiCheckCircle className="size-3.5 text-amber-400" />
                  Free Consultation
                </span>
                <span className="flex items-center gap-1.5">
                  <FiCheckCircle className="size-3.5 text-amber-400" />
                  Choice of Timber
                </span>
                <span className="flex items-center gap-1.5">
                  <FiCheckCircle className="size-3.5 text-amber-400" />
                  Photo & Video Updates
                </span>
              </div>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <Button
                href="/custom-artwork/request"
                variant="white"
                size="lg"
                rounded="xl"
                leftIcon={<FiEdit3 className="size-4" />}
              >
                Start a Custom Request
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
