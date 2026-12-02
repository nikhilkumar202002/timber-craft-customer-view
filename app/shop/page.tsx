import ShopCatalog from "../components/products/ShopCatalog";
import { ALL_SHOP_PRODUCTS } from "../data/shopProducts";

export default function ShopPage() {
  return (
    <ShopCatalog
      products={ALL_SHOP_PRODUCTS}
      title="Handcrafted Timber Collections"
      description="Authentic hand-carved solid teak, sandalwood, and rosewood idols, wall reliefs, and bespoke heirlooms."
    />
  );
}
