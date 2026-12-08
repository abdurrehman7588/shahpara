import type { MetadataRoute } from "next";
import { getCatalog } from "@/lib/woo";
import { latestModified } from "@/lib/catalog";
import { collections, collectionProducts, occasions } from "@/lib/collections";
import { site } from "@/lib/site";
import { guides } from "@/lib/content";

export const revalidate = 3600;

/**
 * Every public page. <lastmod> is the real time a product was last edited in WordPress — and, for a
 * listing, the latest edit among the products on it. Google ignores lastmod once it finds it
 * unreliable, so pages whose date is unknown (About, Contact, Reviews) simply carry none.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const cat = await getCatalog();
  const url = (path: string) => `${site.url}${path}`;
  const all = latestModified(cat.products);

  return [
    { url: url("/"), lastModified: all, changeFrequency: "weekly", priority: 1 },
    { url: url("/shop"), lastModified: all, changeFrequency: "weekly", priority: 0.9 },
    { url: url("/occasions"), lastModified: all, changeFrequency: "weekly", priority: 0.8 },
    { url: url("/reviews"), changeFrequency: "monthly", priority: 0.6 },
    { url: url("/about-us"), changeFrequency: "yearly", priority: 0.5 },
    { url: url("/contact-us"), changeFrequency: "yearly", priority: 0.5 },
    { url: url("/faq"), changeFrequency: "monthly", priority: 0.6 },
    { url: url("/delivery"), changeFrequency: "yearly", priority: 0.5 },
    { url: url("/privacy-policy"), changeFrequency: "yearly", priority: 0.3 },
    { url: url("/guides"), changeFrequency: "monthly", priority: 0.6 },
    ...guides.map((g) => ({ url: url(`/guides/${g.slug}`), lastModified: new Date(g.published), changeFrequency: "monthly" as const, priority: 0.7 })),
    ...collections.map((c) => ({ url: url(`/collections/${c.slug}`), lastModified: latestModified(collectionProducts(cat, c.slug)), changeFrequency: "weekly" as const, priority: 0.8 })),
    ...occasions.map((c) => ({ url: url(`/occasions/${c.slug}`), lastModified: latestModified(collectionProducts(cat, c.slug)), changeFrequency: "weekly" as const, priority: 0.8 })),
    ...cat.activeCategories().map((c) => ({ url: url(`/product-category/${encodeURIComponent(c.slug)}`), lastModified: latestModified(cat.inCategories([c.slug])), changeFrequency: "weekly" as const, priority: 0.6 })),
    ...cat.products.map((p) => ({
      url: url(`/product/${encodeURIComponent(p.slug)}`),
      lastModified: p.modified ? new Date(p.modified) : undefined,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  ];
}
