"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiStar, FiArrowRight, FiShoppingBag, FiTrendingUp } from "react-icons/fi";
import { FaIndianRupeeSign } from "react-icons/fa6";
import ProductCard, { ProductItem } from "./ProductCard";
import ProductSort, { SortOption } from "./ProductSort";
import EmptyState from "../ui/EmptyState";
import Button from "../ui/Button";

export interface RankedProduct extends ProductItem {
  rank: number;
}

interface BestSellersCatalogProps {
  products: RankedProduct[];
}

const ALL = "All Best Sellers";

export default function BestSellersCatalog({ products }: BestSellersCatalogProps) {
  const [activeCategory, setActiveCategory] = useState<string>(ALL);
  const [sortOption, setSortOption] = useState<SortOption>("featured");

  const categories = useMemo(() => {
    const unique = Array.from(new Set(products.map((p) => p.category)));
    return [ALL, ...unique];
  }, [products]);

  const podium = products.slice(0, 3);

  const visibleProducts = useMemo(() => {
    const filtered =
      activeCategory === ALL
        ? products
        : products.filter((p) => p.category === activeCategory);

    return [...filtered].sort((a, b) => {
      switch (sortOption) {
        case "price-low-high":
          return a.price - b.price;
        case "price-high-low":
          return b.price - a.price;
        case "rating":
          return b.rating - a.rating || a.rank - b.rank;
        case "newest":
          return b.id - a.id;
        case "featured":
        default:
          return a.rank - b.rank;
      }
    });
  }, [products, activeCategory, sortOption]);

  return (
    <>
      {/* =========================================================
          TOP 3 PODIUM SPOTLIGHT
         ========================================================= */}
      {podium.length > 0 && (
        <section className="mb-14 sm:mb-16">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-900">
                The Podium
              </span>
              <h2 className="mt-1 text-xl sm:text-2xl font-bold tracking-tight text-neutral-900">
                Most Loved This Season
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {podium.map((product, idx) => (
              <PodiumCard key={product.id} product={product} featured={idx === 0} />
            ))}
          </div>
        </section>
      )}

      {/* =========================================================
          FULL RANKED LIST: CATEGORY CHIPS + SORT
         ========================================================= */}
      <section>
        <div className="mb-6 flex flex-col gap-4 pb-5 border-b border-neutral-200/80 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-900">
              Full Ranking
            </span>
            <h2 className="mt-1 text-xl sm:text-2xl font-bold tracking-tight text-neutral-900">
              All Best-Selling Heirlooms
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-neutral-500">
              Showing {visibleProducts.length} of {products.length} pieces
            </p>
          </div>
          <ProductSort
            value={sortOption}
            onChange={setSortOption}
            className="self-start md:self-auto"
          />
        </div>

        {/* Category Chips */}
        <div className="-mx-4 mb-8 overflow-x-auto px-4 sm:mx-0 sm:px-0">
          <div className="flex w-max gap-2 sm:w-auto sm:flex-wrap">
            {categories.map((cat) => {
              const isActive = cat === activeCategory;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  aria-pressed={isActive}
                  className={`whitespace-nowrap rounded-full border px-4 py-1.5 text-xs font-semibold transition-all duration-200 ${
                    isActive
                      ? "border-neutral-950 bg-neutral-950 text-white shadow-sm"
                      : "border-neutral-200 bg-white text-neutral-700 hover:border-neutral-950 hover:text-neutral-950"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {visibleProducts.length === 0 ? (
          <EmptyState
            variant="card"
            icon={<FiShoppingBag className="size-7" />}
            title="No Best Sellers Here Yet"
            description="None of our top-selling pieces belong to this category right now. Explore the full ranking instead."
            action={{
              label: "Show All Best Sellers",
              onClick: () => setActiveCategory(ALL),
              variant: "primary",
            }}
          />
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
            {visibleProducts.map((product) => (
              <div key={product.id} className="relative w-full">
                <ProductCard product={product} />
                <span
                  className={`pointer-events-none absolute -top-2 -left-2 z-10 flex size-8 items-center justify-center rounded-full border-2 border-[#fcfbf9] text-[11px] font-extrabold shadow-md ${
                    product.rank <= 3
                      ? "bg-amber-500 text-neutral-950"
                      : "bg-neutral-950 text-white"
                  }`}
                  aria-label={`Rank ${product.rank}`}
                >
                  #{product.rank}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}

/* -----------------------------------------------------------
   Podium card: large image tile with rank, rating & price
   ----------------------------------------------------------- */
function PodiumCard({
  product,
  featured,
}: {
  product: RankedProduct;
  featured: boolean;
}) {
  const rankLabel = ["Gold", "Silver", "Bronze"][product.rank - 1] ?? "";

  return (
    <Link
      href={`/products/${product.slug}`}
      className={`group relative flex flex-col overflow-hidden rounded-3xl border bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
        featured
          ? "border-amber-300/80 ring-1 ring-amber-200/60"
          : "border-neutral-200/90 hover:border-neutral-300"
      }`}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-100">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
          priority={featured}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-neutral-950/10 to-transparent" />

        {/* Rank Medallion */}
        <div className="absolute top-4 left-4 flex items-center gap-2 rounded-full bg-neutral-950/85 backdrop-blur-md border border-white/10 py-1 pl-1 pr-3.5 shadow-md">
          <span className="flex size-7 items-center justify-center rounded-full bg-amber-500 text-xs font-extrabold text-neutral-950">
            {product.rank}
          </span>
          <span className="text-[11px] font-bold uppercase tracking-widest text-white">
            {rankLabel} Seller
          </span>
        </div>

        {/* Bottom overlay: name & rating */}
        <div className="absolute inset-x-0 bottom-0 p-5">
          <span className="text-[11px] font-medium uppercase tracking-wider text-amber-300/90">
            {product.category}
          </span>
          <h3 className="mt-0.5 text-base sm:text-lg font-bold leading-snug text-white line-clamp-2">
            {product.name}
          </h3>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 p-5">
        <div>
          <div className="flex items-center gap-1 text-xs">
            <FiStar className="size-3.5 fill-amber-400 text-amber-400" />
            <span className="font-semibold text-neutral-800">
              {product.rating.toFixed(1)}
            </span>
            <span className="text-neutral-400">
              ({product.reviewsCount} reviews)
            </span>
          </div>
          <span className="mt-1 flex items-center text-lg font-bold text-neutral-950">
            <FaIndianRupeeSign className="size-3.5 mr-0.5" />
            {product.price.toLocaleString("en-IN")}
          </span>
        </div>
        <span className="flex size-10 items-center justify-center rounded-full border border-neutral-200 text-neutral-700 transition-all duration-300 group-hover:border-neutral-950 group-hover:bg-neutral-950 group-hover:text-amber-400">
          <FiArrowRight className="size-4" />
        </span>
      </div>
    </Link>
  );
}

/* -----------------------------------------------------------
   Small helper re-exported for the hero CTA row
   ----------------------------------------------------------- */
export function BestSellersHeroCta() {
  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <Button
        href="#best-seller-list"
        variant="white"
        size="lg"
        rounded="xl"
        leftIcon={<FiTrendingUp className="size-4" />}
      >
        Explore the Ranking
      </Button>
      <Link
        href="/shop"
        className="inline-flex items-center justify-center gap-2 rounded-xl border border-neutral-700 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white hover:text-neutral-950"
      >
        Browse Full Catalog
        <FiArrowRight className="size-4" />
      </Link>
    </div>
  );
}
