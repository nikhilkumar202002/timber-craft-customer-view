import type { Metadata } from "next";
import ShopCatalog from "../../components/products/ShopCatalog";
import { ALL_SHOP_PRODUCTS, rankByNewest } from "../../data/shopProducts";

export const metadata: Metadata = {
  title: "New Arrivals | TimberCraft - Handcrafted Artisanal Woodwork",
  description: "Freshly carved idols, sculptures and homeware — the latest pieces to leave our workshop benches.",
};

const NEW_ARRIVAL_COUNT = 8;

export default function NewArrivalsPage() {
  return (
    <ShopCatalog
      products={rankByNewest(ALL_SHOP_PRODUCTS).slice(0, NEW_ARRIVAL_COUNT)}
      title="New Arrivals"
      description="Freshly sculpted masterworks and recent workshop drops — finished, inspected and ready to ship."
      backLink={{ href: "/shop", label: "Shop Catalog" }}
    />
  );
}
