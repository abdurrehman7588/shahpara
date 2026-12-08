import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/shop/PageHeader";
import { Reveal } from "@/components/motion/Reveal";
import { guides } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { getCatalog } from "@/lib/woo";

export const metadata: Metadata = pageMeta({
  title: "Gift guides — personalised gift ideas for every occasion",
  description: "Gift ideas from Shahpara for Nikkah, Eid, Ramadan, birthdays, Mother’s and Father’s Day — Eidi envelopes, handmade cards and calligraphy gifts, made in Lahore.",
  path: "/guides",
});

export const revalidate = 300;

export default async function GuidesPage() {
  const cat = await getCatalog();
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Gift guides" }]}
        label="Gift guides"
        title={["Not sure what", <em key="g" className="italic text-stamp">to give?</em>]}
        intro="Ideas for the occasions our customers ask about most, with the pieces we would choose ourselves."
      />
      <section className="container-site pb-28">
        <ul className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {guides.map((g, i) => {
            const cover = cat.getProduct(g.cover)?.images[0]?.src;
            return (
              <Reveal as="li" key={g.slug} delay={i * 0.06}>
                <Link href={`/guides/${g.slug}`} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[2px] bg-paper-deep">
                    {cover && <Image src={cover} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-[1.4s] ease-paper group-hover:scale-105" />}
                  </div>
                  <h2 className="mt-5 font-display text-2xl leading-snug group-hover:text-stamp">{g.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{g.description}</p>
                </Link>
              </Reveal>
            );
          })}
        </ul>
      </section>
    </>
  );
}
