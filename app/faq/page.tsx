import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/shop/PageHeader";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { faqGroups } from "@/lib/content";
import { jsonLd, pageMeta } from "@/lib/seo";
import { whatsappLink } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "FAQ — ordering, delivery & payment",
  description: "Answers about ordering personalised gifts from Shahpara: Urdu and English text, sending photos, 4–5 day delivery, the flat Rs. 350 delivery charge, and paying by bank transfer, Easypaisa or JazzCash.",
  path: "/faq",
});

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqGroups.flatMap((g) => g.items).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function FaqPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "FAQ" }]}
        label="Questions & answers"
        title={["Before you", <em key="o" className="italic text-stamp">order.</em>]}
        intro="Everything about personalising, delivery and payment. Can’t find your answer? Ask us on WhatsApp — it’s the fastest way to reach us."
      />
      <div className="container-site grid gap-14 pb-28 lg:grid-cols-12">
        <nav aria-label="FAQ sections" className="hidden lg:col-span-3 lg:block">
          <ul className="sticky top-[calc(var(--header-h)+2rem)] space-y-3 text-sm">
            {faqGroups.map((g) => (
              <li key={g.title}>
                <a href={`#${slug(g.title)}`} className="link-underline text-ink-soft hover:text-ink">
                  {g.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="space-y-16 lg:col-span-8 lg:col-start-5">
          {faqGroups.map((g) => (
            <section key={g.title} id={slug(g.title)} className="scroll-mt-28" aria-labelledby={`${slug(g.title)}-h`}>
              <h2 id={`${slug(g.title)}-h`} className="text-display-sm">
                {g.title}
              </h2>
              <div className="mt-6 divide-y divide-ink/10 border-y border-ink/10">
                {g.items.map((f) => (
                  <details key={f.q} className="group [&_summary::-webkit-details-marker]:hidden">
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5">
                      <h3 className="font-display text-lg leading-snug">{f.q}</h3>
                      <span className="text-xl font-light transition-transform duration-300 group-open:rotate-45" aria-hidden>
                        +
                      </span>
                    </summary>
                    <p className="-mt-1 max-w-2xl pb-6 leading-relaxed text-ink-soft">{f.a}</p>
                  </details>
                ))}
              </div>
            </section>
          ))}
          <Reveal className="rounded-sm bg-paper-deep px-6 py-8 sm:px-10">
            <p className="font-display text-2xl">Still have a question?</p>
            <p className="mt-2 text-ink-soft">
              Message us and we’ll reply as soon as we can. You can also read our <Link href="/delivery" className="link-underline font-semibold text-ink">delivery & payment</Link> details and{" "}
              <Link href="/about-us#terms" className="link-underline font-semibold text-ink">terms</Link>.
            </p>
            <ButtonLink href={whatsappLink("Hello Shahpara, I have a question.")} className="mt-6">
              Ask on WhatsApp
            </ButtonLink>
          </Reveal>
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqJsonLd)} />
    </>
  );
}

function slug(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
