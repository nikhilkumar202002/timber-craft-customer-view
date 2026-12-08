import type { CategoryItem } from "../components/categories/CategoryCard";

export interface CategoryInfo extends CategoryItem {
  description: string;
  /** Product categories (from ALL_SHOP_PRODUCTS) that belong in this listing. */
  matches?: string[];
}

export const CATEGORIES: CategoryInfo[] = [
  { id: 1, name: "Wooden Idols & Deities", slug: "wooden-idols-deities", image: "/category/Wooden_Ganesha_Shelf_Display.png", description: "Devotional murtis carved to traditional iconographic proportions.", matches: ["Wooden Idols & Deities"] },
  { id: 2, name: "Idols & Sculptures", slug: "idols-sculptures", image: "/category/Wooden_Lakshmi_Lifestyle.png", description: "Devotional icons, spiritual idols and fine-art figurines.", matches: ["Wooden Idols & Deities", "Wooden Sculptures"] },
  { id: 3, name: "Trophies & Awards", slug: "trophies-awards", image: "/category/Wooden_Elephant_Lifestyle.png", description: "Prestigious corporate awards, plaques and custom mementos.", matches: ["Trophies & Awards"] },
  { id: 4, name: "Wooden Wall Art", slug: "wooden-wall-art", image: "/category/Wooden_Krishna_Lifestyle_Shot.png", description: "Carved murals, relief panels and statement pieces for walls.", matches: ["Wooden Wall Art"] },
  { id: 5, name: "Wall Hangings", slug: "wall-hangings", image: "/category/Wooden_Krishna_Lifestyle_Shot.png", description: "Ornate carved wooden murals, panels and relief carvings.", matches: ["Wooden Wall Art"] },
  { id: 6, name: "Wooden Sculptures", slug: "wooden-sculptures", image: "/category/Wooden_Elephant_Lifestyle.png", description: "Animals, figures and fine-art forms in solid hardwood.", matches: ["Wooden Sculptures"] },
  { id: 7, name: "Home Decor", slug: "home-decor", image: "/category/Wooden_Chopping_Board_Overhead.png", description: "Artisan boards, trays, bowls and tabletop accents.", matches: ["Home Decor"] },
  { id: 8, name: "Personalised Gifts", slug: "personalised-gifts", image: "/category/Wooden_Lakshmi_Lifestyle.png", description: "Engraved, bespoke timber keepsakes for every occasion." },
  { id: 9, name: "Wooden Accessories", slug: "wooden-accessories", image: "/category/Wooden_Chopping_Board_Overhead.png", description: "Everyday objects crafted from offcuts and fine hardwoods.", matches: ["Home Decor"] },
  { id: 10, name: "Corporate Gifts", slug: "corporate-gifts", image: "/category/Wooden_Ganesha_Shelf_Display.png", description: "Branded, engraved and bulk-ordered heirloom gifts.", matches: ["Trophies & Awards"] },
  { id: 11, name: "Custom Artwork", slug: "custom-artwork", image: "/category/Wooden_Krishna_Lifestyle_Shot.png", description: "Pieces that began as a client's sketch, photo or idea." },
  { id: 12, name: "Limited Editions", slug: "limited-editions", image: "/category/Wooden_Lakshmi_Lifestyle.png", description: "Numbered releases carved from rare and reclaimed hardwoods." },
];

/** Categories shown on the /categories index (hides nav aliases). */
export const PRIMARY_CATEGORY_SLUGS = [
  "wooden-idols-deities",
  "trophies-awards",
  "wooden-wall-art",
  "wooden-sculptures",
  "home-decor",
  "personalised-gifts",
  "wooden-accessories",
  "corporate-gifts",
  "custom-artwork",
  "limited-editions",
];

export function getCategory(slug: string) {
  return CATEGORIES.find((c) => c.slug === slug);
}
