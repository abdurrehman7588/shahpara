import Hero from "@/components/home/Hero";
import CollectionsGrid from "@/components/home/CollectionsGrid";
import ProductRail from "@/components/home/ProductRail";
import Story from "@/components/home/Story";
import HowItWorks from "@/components/home/HowItWorks";
import OccasionsList from "@/components/home/OccasionsList";
import Spotlight from "@/components/home/Spotlight";
import Promise from "@/components/home/Promise";
import StudioGallery from "@/components/home/StudioGallery";
import SectionHeading from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { collections, occasions, collectionProducts, coverProduct, homeSections, SIGNATURE } from "@/lib/collections";
import { getCatalog } from "@/lib/woo";
import { site } from "@/lib/site";
import Link from "next/link";
import ReviewWall from "@/components/reviews/ReviewWall";
import ReviewsHeading from "@/components/reviews/ReviewsHeading";
import { reviews } from "@/lib/reviews";
import { jsonLd, pageMeta, ORGANIZATION_ID, WEBSITE_ID } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Shahpara — Handmade & personalised gifts from Lahore",
  absoluteTitle: true,
  description: site.description,
  path: "/",
});

// Who Shahpara is, and the site's own search — read by Google for the brand panel and site name.
const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "OnlineStore"],
      "@id": ORGANIZATION_ID,
      name: site.name,
      alternateName: site.urduName,
      url: site.url,
      logo: site.logo,
      image: site.heroImages[0],
      description: site.description,
      slogan: site.tagline,
      email: site.email,
      telephone: `+${site.whatsapp}`,
      address: { "@type": "PostalAddress", addressLocality: "Lahore", addressCountry: "PK" },
      contactPoint: { "@type": "ContactPoint", contactType: "customer service", telephone: `+${site.whatsapp}`, email: site.email, areaServed: "PK", availableLanguage: ["en", "ur"] },
      sameAs: [site.instagram.url, site.facebook.url],
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: site.url,
      name: site.name,
      alternateName: site.urduName,
      description: site.description,
      inLanguage: "en-PK",
      publisher: { "@id": ORGANIZATION_ID },
      potentialAction: {
        "@type": "SearchAction",
        target: { "@type": "EntryPoint", urlTemplate: `${site.url}/shop?q={search_term_string}` },
        "query-input": "required name=search_term_string",
      },
    },
  ],
};

export const revalidate = 300;

export default async function Home() {
  const cat = await getCatalog();
  // A product's photo; if that product has been removed in WordPress, another product's photo stands in.
  const photo = (slug: string, index = 0) => cat.photo(slug, index) ?? { src: site.heroImages[0], alt: "Handmade gifts by Shahpara", href: "/shop" };
  const img = (slug: string, index = 0) => {
    const p = photo(slug, index);
    return { image: p.src, imageAlt: p.alt };
  };
  const sections = homeSections(cat);
  const signature = sections.signature.map((p) => cat.toCard(p));
  const wedding = sections.wedding.map((p) => cat.toCard(p));

  const tiles = collections.map((c) => {
    const cover = photo(coverProduct(cat, c)?.slug ?? c.cover);
    return { href: `/collections/${c.slug}`, title: c.title, urdu: c.urdu, kicker: c.kicker, count: collectionProducts(cat, c.slug).length, image: cover.src, imageAlt: cover.alt };
  });

  const occasionRows = occasions.map((o) => {
    const cover = photo(coverProduct(cat, o)?.slug ?? o.cover);
    return { href: `/occasions/${o.slug}`, title: o.title, urdu: o.urdu, kicker: o.kicker, count: collectionProducts(cat, o.slug).length, image: cover.src, imageAlt: cover.alt };
  });

  const steps = [
    { title: "Choose a piece", body: "Start with a Nikkah paper, a name board, a card or a keepsake — over a hundred pieces, each made to order.", ...img("name-board"), href: "/shop", linkLabel: "Browse the shop" },
    { title: "Write your words", body: "Add names, captions, dates and photos right on the product page — in English or Urdu. Spell-checked text helps us get it exactly right.", ...img("wrapfold-card", 1) },
    { title: "We confirm, then craft", body: "We acknowledge every order and confirm the details with you on WhatsApp or email before we begin making it by hand.", ...img("quilling-with-shahpara") },
    { title: "It arrives in 4–5 days", body: "Packed with care and delivered to you — or sent straight to the person it’s for.", ...img("husan-e-eid", 1), href: "/about-us#terms", linkLabel: "Delivery & ordering terms" },
  ];

  const gallerySlugs: [string, number][] = [
    [SIGNATURE.harfEGul, 1],
    ["personalized-perfume", 0],
    ["polaroid-neon-board", 0],
    ["ramazan-calendar", 0],
    ["memory-frame", 0],
    ["chamkeeli-eidi-2", 1],
    ["title-pendant", 0],
    ["nazrana-e-eid-envelope", 0],
  ];
  const gallery = sections.gallery.length ? sections.gallery.slice(0, 8).map((p) => photo(p.slug)) : gallerySlugs.map(([s, i]) => photo(s, i));

  return (
    <>
      <Hero />
      <CollectionsGrid tiles={tiles} />

      <section className="container-site pb-24 lg:pb-36" aria-labelledby="signature-title">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div id="signature-title">
            <SectionHeading number="02" label="Best sellers" title={["Best sellers,", <em key="a" className="italic text-stamp">from every chapter.</em>]} />
          </div>
          <Reveal delay={0.15} className="max-w-xs text-sm leading-relaxed text-ink-soft">
            Nikkah cards, name boards, bottles and jars of notes — a first look at each part of the shop.
          </Reveal>
        </div>
        <ProductRail products={signature} label="Best sellers" />
      </section>

      <Spotlight
        label="Wedding & Gifting"
        urdu="اور ہم نے تم کو جوڑا جوڑا پیدا کیا"
        urduNote="“And We created you in pairs.” — Al-Qur’an"
        title={["For the day", <em key="t" className="italic text-stamp">two families meet.</em>]}
        body="Calligraphed Nikkah papers with your names and dates, a Nikkah pen for the signing, mirrors for the rukhsati and trays for the mithai — the wedding table, written by hand."
        image={photo("cards", 0).src}
        imageAlt="Shahpara Nikkah card with calligraphy"
        href="/collections/wedding-and-nikkah"
        cta="Explore wedding & gifting"
        products={wedding}
        tone="rose"
      />

      <section className="bg-paper py-24 lg:py-36" aria-labelledby="occasions-title">
        <div className="container-site">
          <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div id="occasions-title">
              <SectionHeading number="03" label="Shop by occasion" title={["A gift for every", <em key="p" className="italic text-stamp">page of the calendar.</em>]} />
            </div>
            <Reveal delay={0.15}>
              <Link href="/occasions" className="link-underline text-sm font-semibold">
                All occasions
              </Link>
            </Reveal>
          </div>
          <OccasionsList rows={occasionRows} />
        </div>
      </section>

      <HowItWorks steps={steps} />

      <Story image={photo("name-board-mini").src} imageAlt="A handmade name board by Shahpara" detail={photo(SIGNATURE.aina).src} detailAlt="Aina-e-Nigaar calligraphy mirror" />

      <section className="py-24 lg:py-32" aria-labelledby="reviews-title">
        <div className="container-site">
          <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <ReviewsHeading id="reviews-title" number="06" />
            <Reveal delay={0.15}>
              <Link href="/reviews" className="link-underline text-sm font-semibold">
                Read all {reviews.length} reviews
              </Link>
            </Reveal>
          </div>
          <ReviewWall reviews={reviews.slice(0, 12)} layout="rail" />
        </div>
      </section>

      <Promise />
      <StudioGallery images={gallery} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(siteJsonLd)} />
    </>
  );
}
