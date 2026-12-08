export interface CollectionInfo {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  pieces: number;
}

export const COLLECTIONS: CollectionInfo[] = [
  { slug: "featured", name: "Featured Collection", tagline: "Studio Favourites", description: "Hand-picked themes spotlighting our signature timber aesthetics.", image: "/category/Wooden_Krishna_Lifestyle_Shot.png", pieces: 24 },
  { slug: "bestsellers", name: "Bestsellers", tagline: "Most Loved", description: "The pieces our patrons choose again and again.", image: "/category/Wooden_Ganesha_Shelf_Display.png", pieces: 18 },
  { slug: "new-arrivals", name: "New Arrivals", tagline: "Fresh From the Bench", description: "Recently finished carvings and new workshop drops.", image: "/category/Wooden_Chopping_Board_Overhead.png", pieces: 12 },
  { slug: "divine-sculptures", name: "Divine Sculptures", tagline: "Sacred Iconography", description: "Ganesha, Krishna, Lakshmi and more — carved to traditional proportions.", image: "/category/Wooden_Lakshmi_Lifestyle.png", pieces: 32 },
  { slug: "heritage-art", name: "Heritage Art", tagline: "Regional Traditions", description: "Motifs and techniques from India's great carving schools.", image: "/category/Wooden_Elephant_Lifestyle.png", pieces: 16 },
  { slug: "limited-editions", name: "Limited Editions", tagline: "Numbered Releases", description: "One-of-a-kind and numbered pieces carved from rare hardwoods.", image: "/category/Wooden_Lakshmi_Lifestyle.png", pieces: 8 },
  { slug: "custom-creations", name: "Custom Creations", tagline: "Made to Order", description: "A gallery of commissions — and inspiration for your own.", image: "/category/Wooden_Ganesha_Shelf_Display.png", pieces: 20 },
];

export function getCollection(slug: string) {
  return COLLECTIONS.find((c) => c.slug === slug);
}
