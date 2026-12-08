/**
 * Public origin of the deployed site, used for the sitemap, robots.txt and
 * absolute metadata URLs. Override at build time with NEXT_PUBLIC_SITE_URL.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://timbercraft.com").replace(/\/+$/, "");

/** Private or transactional pages that search engines should not index. */
export const NO_INDEX_PATHS = [
  "/account",
  "/cart",
  "/checkout",
  "/wishlist",
  "/login",
  "/register",
  "/track-order",
  "/custom-artwork/success",
];
