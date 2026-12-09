import type { MetadataRoute } from "next";
import { allowIndexing, site } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  // Until this site replaces the live one (NEXT_PUBLIC_ALLOW_INDEXING=true), nothing is crawlable.
  if (!allowIndexing) return { rules: [{ userAgent: "*", disallow: "/" }] };
  return {
    // Private or per-visitor pages, and the order/webhook endpoints. Product and listing pages stay open.
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/admin", "/cart", "/checkout", "/wishlist"] }],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
