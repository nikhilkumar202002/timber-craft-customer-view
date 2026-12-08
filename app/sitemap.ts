import type { MetadataRoute } from "next";
import { SITE_URL } from "./lib/site";
import { PRODUCTS_CATALOG } from "./products/[slug]/page";
import { BLOG_POSTS } from "./data/blogPosts";
import { CATEGORIES } from "./data/categories";
import { COLLECTIONS } from "./data/collections";

export const dynamic = "force-static";

type Entry = MetadataRoute.Sitemap[number];

const page = (
  path: string,
  priority: number,
  changeFrequency: Entry["changeFrequency"] = "monthly"
): Entry => ({
  url: `${SITE_URL}${path}`,
  lastModified: new Date(),
  changeFrequency,
  priority,
});

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: Entry[] = [
    page("/", 1, "weekly"),
    page("/shop", 0.9, "weekly"),
    page("/shop/best-sellers", 0.8, "weekly"),
    page("/shop/new-arrivals", 0.8, "weekly"),
    page("/categories", 0.8, "weekly"),
    page("/collections", 0.8, "weekly"),
    page("/custom-artwork", 0.9),
    page("/custom-artwork/request", 0.8),
    page("/custom-artwork/how-it-works", 0.7),
    page("/custom-artwork/corporate", 0.7),
    page("/custom-artwork/guidelines", 0.5),
    page("/about", 0.7),
    page("/craftsmanship", 0.7),
    page("/blog", 0.7, "weekly"),
    page("/contact", 0.6),
    page("/faqs", 0.6),
    page("/careers", 0.4),
    page("/shipping", 0.4, "yearly"),
    page("/returns", 0.4, "yearly"),
    page("/payment-info", 0.4, "yearly"),
    page("/refund-policy", 0.3, "yearly"),
    page("/privacy", 0.3, "yearly"),
    page("/terms", 0.3, "yearly"),
    page("/sitemap", 0.2, "yearly"),
  ];

  // /products/[slug] is canonical; /product/[slug] is an alias and is left out.
  const products = Object.keys(PRODUCTS_CATALOG).map((slug) => page(`/products/${slug}`, 0.8, "weekly"));
  const categories = CATEGORIES.map((c) => page(`/categories/${c.slug}`, 0.7, "weekly"));
  const collections = COLLECTIONS.map((c) => page(`/collections/${c.slug}`, 0.7, "weekly"));
  const posts = BLOG_POSTS.map((p) => page(`/blog/${p.slug}`, 0.6));

  return [...staticPages, ...products, ...categories, ...collections, ...posts];
}
