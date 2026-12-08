import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ShopCatalog from "../../components/products/ShopCatalog";
import { ALL_SHOP_PRODUCTS } from "../../data/shopProducts";
import { CATEGORIES, getCategory } from "../../data/categories";

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) return {};
  return {
    title: `${category.name} | TimberCraft - Handcrafted Artisanal Woodwork`,
    description: category.description,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  const matched = category.matches
    ? ALL_SHOP_PRODUCTS.filter((p) => category.matches!.includes(p.category))
    : [];
  // Categories without dedicated stock (e.g. personalised gifts) show customisable pieces.
  const products =
    matched.length > 0 ? matched : ALL_SHOP_PRODUCTS.filter((p) => p.isCustomizable);

  return (
    <ShopCatalog
      products={products}
      title={category.name}
      description={category.description}
      backLink={{ href: "/categories", label: "All Categories" }}
    />
  );
}
