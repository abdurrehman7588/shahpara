import Link from "next/link";
import PageHeader, { type Crumb } from "@/components/shop/PageHeader";
import ProductBrowser from "@/components/shop/ProductBrowser";
import type { Catalog } from "@/lib/catalog";
import { collectionProducts, coverProduct, type Collection } from "@/lib/collections";
import { buildFilterGroups } from "@/lib/filters";
import { site } from "@/lib/site";
import { jsonLd as ldJson } from "@/lib/seo";
import { collectionAbout, getGuide, guidesFor, type Guide } from "@/lib/content";
import { cn } from "@/lib/utils";

/** Shared layout for collection and occasion landing pages. */
export default function CollectionPage({ catalog: cat, collection, crumbs, siblings, siblingBase, label }: { catalog: Catalog; collection: Collection; crumbs: Crumb[]; siblings: Collection[]; siblingBase: string; label: string }) {
  const list = collectionProducts(cat, collection.slug);
  const cover = coverProduct(cat, collection);
  const groups = buildFilterGroups(cat, list).filter((g) => g.key !== (siblingBase === "/collections" ? "collection" : "occasion"));
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: collection.title,
    description: collection.intro,
    url: `${site.url}${siblingBase}/${collection.slug}`,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: list.length,
      itemListElement: list.slice(0, 30).map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${site.url}/product/${encodeURIComponent(p.slug)}`, name: p.name })),
    },
  };
  const related = (guidesFor[collection.slug] ?? []).map(getGuide).filter((g): g is Guide => !!g);
  const titleWords = collection.title.split(" ");
  const head = titleWords.slice(0, Math.ceil(titleWords.length / 2)).join(" ");
  const tail = titleWords.slice(Math.ceil(titleWords.length / 2)).join(" ");

  return (
    <>
      <PageHeader
        crumbs={crumbs}
        label={label}
        urdu={collection.urdu}
        title={tail ? [head, <em key="t" className="italic text-stamp">{tail}</em>] : [head]}
        intro={collection.intro}
        image={cover?.images[0]?.src}
        imageAlt={cover ? `${cover.name} by Shahpara` : undefined}
        count={list.length}
      />
      <nav className="container-site mb-10" aria-label={`Other ${label.toLowerCase()}s`}>
        <ul className="scrollbar-none -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
          {siblings.map((s) => (
            <li key={s.slug} className="shrink-0">
              <Link
                href={`${siblingBase}/${s.slug}`}
                aria-current={s.slug === collection.slug ? "page" : undefined}
                className={cn("inline-flex rounded-full border px-4 py-2 text-sm transition-colors", s.slug === collection.slug ? "border-stamp bg-stamp text-paper-bright" : "border-ink/15 text-ink-soft hover:border-ink/40 hover:text-ink")}
              >
                {s.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <section className="container-site pb-28">
        <ProductBrowser products={list.map((p) => cat.toCard(p))} groups={groups} showFilters={groups.length > 0} />
      </section>
      {related.length > 0 && (
        <section className="container-site pb-24" aria-labelledby="collection-guides">
          <h2 id="collection-guides" className="label">Gift guide{related.length > 1 ? "s" : ""}</h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2">
            {related.map((g) => (
              <li key={g.slug}>
                <Link href={`/guides/${g.slug}`} className="group flex h-full flex-col justify-between gap-4 rounded-[2px] border border-ink/15 p-6 transition-colors hover:border-ink/40">
                  <span>
                    <span className="block font-display text-xl leading-snug group-hover:text-stamp">{g.title}</span>
                    <span className="mt-2 block text-sm leading-relaxed text-ink-soft">{g.description}</span>
                  </span>
                  <span className="text-sm font-medium text-stamp">Read the guide &rarr;</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      {collectionAbout[collection.slug] && (
        <section className="border-t border-ink/10 bg-paper-deep/50 py-20 lg:py-24" aria-labelledby="about-collection">
          <div className="container-site grid gap-8 lg:grid-cols-12">
            <h2 id="about-collection" className="text-display-sm lg:col-span-4">
              About <em className="italic text-stamp">{collection.title}</em>
            </h2>
            <div className="max-w-2xl space-y-4 text-lg leading-relaxed text-ink-soft lg:col-span-7 lg:col-start-6">
              {collectionAbout[collection.slug].map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </div>
        </section>
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={ldJson(jsonLd)} />
    </>
  );
}
