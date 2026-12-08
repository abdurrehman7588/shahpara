import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/shop/PageHeader";
import ProductCard from "@/components/product/ProductCard";
import { ButtonLink } from "@/components/ui/Button";
import { getGuide, guides } from "@/lib/content";
import { jsonLd, pageMeta, ORGANIZATION_ID } from "@/lib/seo";
import { site } from "@/lib/site";
import { getCatalog } from "@/lib/woo";

export const dynamicParams = false;
export const revalidate = 300;

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const g = getGuide(params.slug);
  if (!g) return {};
  const cover = (await getCatalog()).getProduct(g.cover);
  const meta = pageMeta({ title: g.title, description: g.description, path: `/guides/${g.slug}`, image: cover?.images[0]?.src, imageAlt: cover ? `${cover.name} by Shahpara` : undefined });
  return { ...meta, openGraph: { ...meta.openGraph, type: "article", publishedTime: g.published } };
}

export default async function GuidePage({ params }: { params: { slug: string } }) {
  const g = getGuide(params.slug);
  if (!g) notFound();
  const cat = await getCatalog();
  // Products removed in WordPress simply drop out; a section left with none is not shown.
  const sections = g.sections.map((s) => ({ ...s, cards: cat.getProducts(s.products).filter((p) => p.images.length).map((p) => cat.toCard(p)) })).filter((s) => s.cards.length);
  const cover = cat.getProduct(g.cover)?.images[0]?.src;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: g.title,
    description: g.description,
    image: cover ? [cover] : undefined,
    datePublished: g.published,
    author: { "@type": "Organization", "@id": ORGANIZATION_ID, name: site.name },
    publisher: { "@type": "Organization", "@id": ORGANIZATION_ID, name: site.name, logo: { "@type": "ImageObject", url: site.logo } },
    mainEntityOfPage: `${site.url}/guides/${g.slug}`,
  };

  return (
    <article className="pb-28">
      <header className="container-site max-w-3xl pt-8 sm:pt-12">
        <Breadcrumbs crumbs={[{ href: "/guides", label: "Gift guides" }, { label: g.title }]} />
        <p className="label mt-10 text-turmeric-text">Gift guide</p>
        <h1 className="mt-3 text-display-lg">{g.title}</h1>
        <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink-soft">
          {g.intro.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
      </header>

      {sections.map((s) => (
        <section key={s.heading} className="container-site mt-20" aria-labelledby={`h-${s.heading.length}-${s.products[0]}`}>
          <div className="max-w-3xl">
            <h2 id={`h-${s.heading.length}-${s.products[0]}`} className="text-display-sm">
              {s.heading}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-soft">{s.body}</p>
          </div>
          <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
            {s.cards.map((p) => (
              <li key={p.slug}>
                <ProductCard product={p} sizes="(min-width: 1024px) 23vw, 50vw" />
              </li>
            ))}
          </ul>
        </section>
      ))}

      <div className="container-site mt-20 border-t border-ink/10 pt-10">
        <ButtonLink href={g.more.href}>{g.more.label}</ButtonLink>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(articleJsonLd)} />
    </article>
  );
}
