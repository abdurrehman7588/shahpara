import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/shop/PageHeader";
import ReviewsHeading from "@/components/reviews/ReviewsHeading";
import ReviewWall from "@/components/reviews/ReviewWall";
import { reviews } from "@/lib/reviews";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Customer reviews",
  description: "Messages from Shahpara customers about their handmade and personalised gifts — Nikkah cards, Eidi, Mother's Day postcards, bouquets and more.",
  path: "/reviews",
});

export default function ReviewsPage() {
  return (
    <>
      <header className="container-site pb-14 pt-8 sm:pt-12 lg:pb-20">
        <Breadcrumbs crumbs={[{ label: "Reviews" }]} />
        <ReviewsHeading as="h1" count={reviews.length} className="mt-10" />
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
          Messages our customers sent after their gifts arrived — shared in our Instagram stories, with names hidden for privacy. Tap any message to read it full-size.
        </p>
      </header>
      <section className="container-site pb-28">
        <ReviewWall reviews={reviews} layout="grid" />
        <p className="mt-14 text-center text-sm text-ink-soft">
          More in our Instagram highlights —{" "}
          <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="link-underline font-semibold text-ink">
            {site.instagram.handle}
          </a>
        </p>
      </section>
    </>
  );
}
