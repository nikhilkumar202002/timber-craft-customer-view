"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { FiFilter, FiX, FiArrowLeft, FiShoppingBag } from "react-icons/fi";
import ProductFilters, {
  FilterState,
  initialFilterState,
} from "./ProductFilters";
import ProductSort, { SortOption } from "./ProductSort";
import ProductGrid from "./ProductGrid";
import Button from "../ui/Button";
import EmptyState from "../ui/EmptyState";
import type { ShopProductItem } from "../../data/shopProducts";

export interface ShopCatalogProps {
  products: ShopProductItem[];
  title: string;
  description: string;
  backLink?: { href: string; label: string };
}

export default function ShopCatalog({
  products,
  title,
  description,
  backLink = { href: "/", label: "Home" },
}: ShopCatalogProps) {
  const [filters, setFilters] = useState<FilterState>(initialFilterState);
  const [sortOption, setSortOption] = useState<SortOption>("featured");
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  // Compute filtered & sorted products
  const filteredProducts = useMemo(() => {
    return products.filter((item) => {
      // Category filter
      if (
        filters.categories.length > 0 &&
        !filters.categories.includes(item.category)
      ) {
        return false;
      }

      // Wood species filter
      if (
        filters.woodTypes.length > 0 &&
        (!item.woodType || !filters.woodTypes.includes(item.woodType))
      ) {
        return false;
      }

      // Finish filter
      if (
        filters.finishes.length > 0 &&
        (!item.finish || !filters.finishes.includes(item.finish))
      ) {
        return false;
      }

      // Price range filter
      if (
        item.price < filters.priceRange[0] ||
        item.price > filters.priceRange[1]
      ) {
        return false;
      }

      // Minimum rating filter
      if (filters.minRating !== null && item.rating < filters.minRating) {
        return false;
      }

      // On sale filter
      if (
        filters.onSaleOnly &&
        (!item.originalPrice || item.originalPrice <= item.price)
      ) {
        return false;
      }

      // Customizable filter
      if (filters.customizableOnly && !item.isCustomizable) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      switch (sortOption) {
        case "price-low-high":
          return a.price - b.price;
        case "price-high-low":
          return b.price - a.price;
        case "rating":
          return b.rating - a.rating;
        case "newest":
          return b.id - a.id;
        case "featured":
        default:
          return 0; // Maintain natural curated ordering
      }
    });
  }, [products, filters, sortOption]);

  const activeFiltersCount =
    filters.categories.length +
    filters.woodTypes.length +
    filters.finishes.length +
    (filters.minRating !== null ? 1 : 0) +
    (filters.inStockOnly ? 1 : 0) +
    (filters.onSaleOnly ? 1 : 0) +
    (filters.customizableOnly ? 1 : 0) +
    (filters.priceRange[0] > 0 || filters.priceRange[1] < 50000 ? 1 : 0);

  return (
    <div className="w-full bg-[#fcfbf9] min-h-screen pb-20 pt-8 sm:pt-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Navigation Breadcrumb */}
        <div className="mb-4">
          <Link
            href={backLink.href}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-500 hover:text-neutral-950 transition-colors"
          >
            <FiArrowLeft className="size-3.5" />
            <span>{backLink.label}</span>
          </Link>
        </div>

        {/* Page Heading & Description */}
        <div className="mb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-4 pb-6 border-b border-neutral-200/80">
          <div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-neutral-900">
              {title}
            </h1>
            <p className="mt-1.5 text-xs sm:text-sm text-neutral-500 max-w-2xl">
              {description}
            </p>
          </div>

          {/* Action Row: Mobile Filter Trigger & Sort Dropdown */}
          <div className="flex items-center gap-3 self-start md:self-auto">
            {/* Mobile Filter Toggle Button */}
            <div className="lg:hidden">
              <Button
                type="button"
                variant="secondary"
                size="sm"
                rounded="xl"
                onClick={() => setIsMobileFiltersOpen(true)}
                leftIcon={<FiFilter className="size-3.5" />}
              >
                Filters {activeFiltersCount > 0 && `(${activeFiltersCount})`}
              </Button>
            </div>

            {/* Sort Dropdown */}
            <ProductSort value={sortOption} onChange={setSortOption} />
          </div>
        </div>

        {/* Main Catalog Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Desktop Left Sidebar: Filters */}
          <div className="hidden lg:block lg:col-span-4 xl:col-span-3 sticky top-24">
            <ProductFilters
              filters={filters}
              onChange={setFilters}
              onReset={() => setFilters(initialFilterState)}
              totalResultsCount={filteredProducts.length}
            />
          </div>

          {/* Right Column: Filtered Product Grid */}
          <div className="lg:col-span-8 xl:col-span-9">
            <ProductGrid
              products={filteredProducts}
              columns={3}
              emptyState={
                <EmptyState
                  variant="card"
                  icon={<FiShoppingBag className="size-7" />}
                  title="No Matching Handcrafted Pieces"
                  description="We couldn't find any wooden pieces matching all your selected filters. Try broadening your criteria or reset filters."
                  action={{
                    label: "Reset All Filters",
                    onClick: () => setFilters(initialFilterState),
                    variant: "primary",
                  }}
                />
              }
            />
          </div>
        </div>

        {/* =========================================================
            MOBILE FILTER DRAWER MODAL
           ========================================================= */}
        {isMobileFiltersOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            {/* Backdrop */}
            <div
              className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
              onClick={() => setIsMobileFiltersOpen(false)}
            />

            {/* Slide-over Drawer Panel */}
            <div className="fixed inset-y-0 right-0 z-50 w-full max-w-xs sm:max-w-sm bg-white shadow-2xl flex flex-col">
              <div className="flex items-center justify-between p-4 border-b border-neutral-100">
                <div className="flex items-center gap-2">
                  <FiFilter className="size-4" />
                  <h2 className="text-sm font-bold text-neutral-900">
                    Filter Collections
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setIsMobileFiltersOpen(false)}
                  className="rounded-lg p-1.5 text-neutral-500 hover:bg-neutral-100"
                  aria-label="Close filters"
                >
                  <FiX className="size-4" />
                </button>
              </div>

              {/* Scrollable Filters Body */}
              <div className="flex-1 overflow-y-auto p-4">
                <ProductFilters
                  filters={filters}
                  onChange={setFilters}
                  onReset={() => setFilters(initialFilterState)}
                  totalResultsCount={filteredProducts.length}
                />
              </div>

              {/* Drawer Apply Footer */}
              <div className="p-4 border-t border-neutral-100 bg-white">
                <Button
                  type="button"
                  variant="primary"
                  size="md"
                  fullWidth
                  rounded="xl"
                  onClick={() => setIsMobileFiltersOpen(false)}
                >
                  Show {filteredProducts.length} Results
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
