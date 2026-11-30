"use client";

import Image from "next/image";
import { useState } from "react";
import { Lightbox } from "@/components/product/ProductGallery";
import { reviewSrc, type Review } from "@/lib/reviews";
import { cn } from "@/lib/utils";

/**
 * Customer review screenshots. "rail": one swipeable row (homepage). "grid": a masonry wall
 * (/reviews). Tapping a review opens it full-size, with previous / next.
 */
export default function ReviewWall({ reviews, layout }: { reviews: Review[]; layout: "rail" | "grid" }) {
  const [open, setOpen] = useState<number | null>(null);
  const count = reviews.length;
  const go = (i: number) => setOpen(((i % count) + count) % count);
  const current = open === null ? null : reviews[open];

  const card = (r: Review, i: number, sizes: string) => (
    <button
      type="button"
      onClick={() => setOpen(i)}
      className="group relative block w-full overflow-hidden rounded-2xl bg-paper-deep text-left shadow-[0_18px_40px_-22px_rgba(43,32,24,0.45)] ring-1 ring-ink/10 transition-transform duration-500 ease-paper hover:-translate-y-1"
      aria-label={`Open review: ${r.text}`}
    >
      <Image src={reviewSrc(r.id)} alt={r.text} width={720} height={1280} sizes={sizes} className="h-auto w-full" loading="lazy" />
    </button>
  );

  return (
    <>
      {layout === "rail" ? (
        <ul className="scrollbar-none -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 pb-4 sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:px-0" aria-label="Customer reviews">
          {reviews.map((r, i) => (
            <li key={r.id} className="w-[62%] shrink-0 snap-start sm:w-[34%] lg:w-[19%]">
              {card(r, i, "(min-width: 1024px) 19vw, (min-width: 640px) 34vw, 62vw")}
            </li>
          ))}
        </ul>
      ) : (
        <ul className="columns-2 gap-4 sm:columns-3 lg:columns-4 [&>li]:mb-4" aria-label="Customer reviews">
          {reviews.map((r, i) => (
            <li key={r.id} className={cn("break-inside-avoid")}>
              {card(r, i, "(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw")}
            </li>
          ))}
        </ul>
      )}
      <Lightbox
        open={current !== null}
        onClose={() => setOpen(null)}
        src={current ? reviewSrc(current.id) : reviewSrc(reviews[0].id)}
        alt={current?.text ?? ""}
        onPrev={count > 1 ? () => go((open ?? 0) - 1) : undefined}
        onNext={count > 1 ? () => go((open ?? 0) + 1) : undefined}
      />
    </>
  );
}
