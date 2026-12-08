import type { Metadata } from "next";
import PageHero from "../components/layout/PageHero";
import CategoryGrid from "../components/categories/CategoryGrid";
import CtaBanner from "../components/content/CtaBanner";
import { CATEGORIES, PRIMARY_CATEGORY_SLUGS } from "../data/categories";
import { ALL_SHOP_PRODUCTS } from "../data/shopProducts";

export const metadata: Metadata = {
  title: "Shop by Category | TimberCraft - Handcrafted Artisanal Woodwork",
  description: "Browse hand-carved idols, trophies, wall art, sculptures, home decor and personalised gifts.",
};

export default function CategoriesPage() {
  const categories = PRIMARY_CATEGORY_SLUGS.map((slug) => CATEGORIES.find((c) => c.slug === slug)!).map((c) => ({
    ...c,
    itemCount: c.matches
      ? ALL_SHOP_PRODUCTS.filter((p) => c.matches!.includes(p.category)).length
      : undefined,
  }));

  return (
    <div className="w-full bg-[#fcfbf9]">
      <PageHero
        eyebrow="Carved Hardwood Categories"
        title="Shop by Category"
        description="From sacred idols to everyday heirlooms — explore every corner of our workshop."
        breadcrumbs={[{ label: "Categories" }]}
      />
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CategoryGrid categories={categories} showItemCount />
        </div>
      </section>
      <CtaBanner
        eyebrow="Can't Find the Right Piece?"
        title="Commission Something Entirely Yours"
      />
    </div>
  );
}
