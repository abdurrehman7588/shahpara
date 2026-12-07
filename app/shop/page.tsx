import type { Metadata } from "next";
import PageHeader from "@/components/shop/PageHeader";
import ProductBrowser from "@/components/shop/ProductBrowser";
import { getCatalog } from "@/lib/woo";
import { buildFilterGroups } from "@/lib/filters";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Shop all handmade & personalised gifts",
  description: "Browse every Shahpara piece — Nikkah papers, cards, name boards, Eidi, frames, bouquets and personalised keepsakes, made by hand in Lahore.",
  path: "/shop",
});

// Cached like every other listing. This page must not read the query string on the server: doing so
// would render it afresh for every visitor. Filters and search are applied in the browser, and old
// WooCommerce links (/shop?category=card) are redirected in next.config.mjs.
export const revalidate = 300;

export default async function ShopPage() {
  const cat = await getCatalog();
  const { products } = cat;
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Shop" }]}
        label="The collection"
        urdu="تحفہ کی رسم"
        title={["Everything we make,", <em key="h" className="italic text-stamp">by hand.</em>]}
        intro="Over a hundred pieces, each made to order in Lahore. Filter by collection or occasion, or search for exactly what you have in mind."
        count={products.length}
      />
      <section className="container-site pb-28">
        <ProductBrowser products={products.map((p) => cat.toCard(p))} groups={buildFilterGroups(cat, products)} />
      </section>
    </>
  );
}
