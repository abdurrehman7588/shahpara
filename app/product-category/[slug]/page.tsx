import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHeader from "@/components/shop/PageHeader";
import ProductBrowser from "@/components/shop/ProductBrowser";
import { getCatalog } from "@/lib/woo";
import { pageMeta } from "@/lib/seo";
import { categoryContent } from "@/lib/categories";

/** Keeps the live store's WooCommerce category URLs (/product-category/<slug>/) working. */
// New categories created in WordPress work without a redeploy.
export const dynamicParams = true;
export const revalidate = 300;

export async function generateStaticParams() {
  return (await getCatalog()).activeCategories().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const cat = await getCatalog();
  const c = cat.getCategory(params.slug);
  if (!c) return {};
  const name = cat.categoryLabel(c);
  const list = cat.inCategories([c.slug]);
  // Name a few real pieces so each category has its own description.
  const examples = list.slice(0, 3).map((p) => p.name);
  const including = examples.length ? `: ${examples.join(", ")}${list.length > examples.length ? " and more" : ""}` : "";
  return pageMeta({
    title: `${name} — handmade & personalised`,
    description: categoryContent[c.slug]?.intro ?? `${name} by Shahpara${including} — handmade and personalised to order in Lahore.`,
    path: `/product-category/${encodeURIComponent(c.slug)}`,
    image: list[0]?.images[0]?.src,
    imageAlt: list[0] ? `${list[0].name} by Shahpara` : undefined,
  });
}

export default async function CategoryPage({ params }: { params: { slug: string } }) {
  const cat = await getCatalog();
  const c = cat.getCategory(params.slug);
  if (!c) notFound();
  const list = cat.inCategories([c.slug]);
  const name = cat.categoryLabel(c);
  return (
    <>
      <PageHeader crumbs={[{ href: "/shop", label: "Shop" }, { label: name }]} label="Category" title={[name]} intro={categoryContent[c.slug]?.intro} count={list.length} />
      <section className="container-site pb-28">
        <ProductBrowser products={list.map((p) => cat.toCard(p))} groups={[]} showFilters={false} />
      </section>
    </>
  );
}
