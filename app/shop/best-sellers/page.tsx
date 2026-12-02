import type { Metadata } from "next";
import ShopCatalog from "../../components/products/ShopCatalog";
import { ALL_SHOP_PRODUCTS } from "../../data/shopProducts";

export const metadata: Metadata = {
  title: "Best Sellers | TimberCraft - Handcrafted Artisanal Woodwork",
  description:
    "Our most-loved hand-carved wooden idols, sculptures, wall art and heirloom decor, ranked by customer reviews and ratings.",
};

const BEST_SELLER_COUNT = 8;

/** Most popular pieces first: review volume weighted by rating. */
const BEST_SELLERS = [...ALL_SHOP_PRODUCTS]
  .sort(
    (a, b) =>
      b.reviewsCount * b.rating - a.reviewsCount * a.rating ||
      b.rating - a.rating
  )
  .slice(0, BEST_SELLER_COUNT);

export default function BestSellersPage() {
  return (
    <ShopCatalog
      products={BEST_SELLERS}
      title="Best Sellers"
      description="Our most-loved hand-carved idols, sculptures, and timber heirlooms, chosen again and again by our patrons."
      backLink={{ href: "/shop", label: "Shop Catalog" }}
    />
  );
}
