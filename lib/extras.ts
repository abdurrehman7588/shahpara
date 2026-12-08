/**
 * Extra, owner-approved text for each product, kept on the site rather than in WordPress
 * so nothing the owner wrote there is changed:
 * - a subtitle shown under the product's name (the name itself stays as it is);
 * - photo alt text, used only where the photo's alt text in WordPress is empty;
 * - the "Good to know" details and questions shown on the product page.
 *
 * Keyed by WooCommerce product ID, so renaming a product or changing its address keeps them.
 * A product with no entry (e.g. one added later) simply shows none of these.
 * Server-only: imported by lib/woo.ts and the product page, never by client components.
 */
import data from "@/lib/data/product-extras.json";
import type { Product } from "@/lib/catalog";

export type ProductExtras = {
  subtitle?: string;
  alt?: string;
  perfectFor?: string;
  suits?: string;
  personalise?: string;
  qa?: { q: string; a: string }[];
};

const extras = data as Record<string, ProductExtras>;

export const extrasFor = (id: number): ProductExtras => extras[String(id)] ?? {};

/** Adds the subtitle, and fills in alt text for photos that have none in WordPress. */
export function withExtras(p: Product): Product {
  const x = extras[String(p.id)];
  if (!x) return p;
  const n = p.images.length;
  return {
    ...p,
    subtitle: x.subtitle,
    images: x.alt
      ? p.images.map((img, i) => (img.alt ? img : { ...img, alt: i === 0 ? x.alt! : `${x.alt} — photo ${i + 1} of ${n}` }))
      : p.images,
  };
}
