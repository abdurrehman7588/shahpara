import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CollectionPage from "@/components/shop/CollectionPage";
import { collections, getCollection, coverProduct } from "@/lib/collections";
import { getCatalog } from "@/lib/woo";
import { pageMeta } from "@/lib/seo";

export const dynamicParams = false;
export const revalidate = 300;

export function generateStaticParams() {
  return collections.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const c = getCollection(params.slug);
  if (!c) return {};
  const cover = coverProduct(await getCatalog(), c);
  return pageMeta({
    title: `${c.title} — handmade in Lahore`,
    description: c.intro,
    path: `/collections/${c.slug}`,
    image: cover?.images[0]?.src,
    imageAlt: cover ? `${cover.name} by Shahpara` : undefined,
  });
}

export default async function Page({ params }: { params: { slug: string } }) {
  const c = getCollection(params.slug);
  if (!c) notFound();
  return <CollectionPage catalog={await getCatalog()} collection={c} label="Collection" crumbs={[{ href: "/shop", label: "Shop" }, { label: c.title }]} siblings={collections} siblingBase="/collections" />;
}
