import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ShopCatalog from "../../components/products/ShopCatalog";
import {
  ALL_SHOP_PRODUCTS,
  ShopProductItem,
  rankByNewest,
  rankByPopularity,
} from "../../data/shopProducts";
import { COLLECTIONS, getCollection } from "../../data/collections";

const COLLECTION_PRODUCTS: Record<string, (all: ShopProductItem[]) => ShopProductItem[]> = {
  featured: (all) => all.slice(0, 8),
  bestsellers: (all) => rankByPopularity(all).slice(0, 8),
  "new-arrivals": (all) => rankByNewest(all).slice(0, 8),
  "divine-sculptures": (all) => all.filter((p) => p.category === "Wooden Idols & Deities"),
  "heritage-art": (all) => all.filter((p) => p.category === "Wooden Wall Art" || p.category === "Wooden Sculptures"),
  "limited-editions": (all) => all.filter((p) => p.badge === "Limited" || p.badge === "Exclusive"),
  "custom-creations": (all) => all.filter((p) => p.isCustomizable),
};

export function generateStaticParams() {
  return COLLECTIONS.map((c) => ({ slug: c.slug }));
}

interface CollectionPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: CollectionPageProps): Promise<Metadata> {
  const { slug } = await params;
  const collection = getCollection(slug);
  if (!collection) return {};
  return {
    title: `${collection.name} | TimberCraft Collections`,
    description: collection.description,
  };
}

export default async function CollectionPage({ params }: CollectionPageProps) {
  const { slug } = await params;
  const collection = getCollection(slug);
  if (!collection) notFound();

  const select = COLLECTION_PRODUCTS[slug] ?? ((all: ShopProductItem[]) => all);

  return (
    <ShopCatalog
      products={select(ALL_SHOP_PRODUCTS)}
      title={collection.name}
      description={collection.description}
      backLink={{ href: "/collections", label: "All Collections" }}
    />
  );
}
