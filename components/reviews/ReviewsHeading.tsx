import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

/**
 * The reviews title, as Shahpara writes it on its Instagram review stories:
 * "🤍 جو اثاثہ ہیں ہمارا" — "those who are our treasure".
 */
export default function ReviewsHeading({ as: Tag = "h2", id, number, count, className }: { as?: "h1" | "h2"; id?: string; number?: string; count?: number; className?: string }) {
  return (
    <div className={className}>
      <Reveal className="flex items-center gap-3">
        {number && <span className="label tabular-nums text-turmeric-text">{number}</span>}
        {number && <span className="h-px w-8 bg-ink/30" aria-hidden />}
        <span className="label">Kind words{count !== undefined ? ` · ${count} reviews` : ""}</span>
      </Reveal>
      <Reveal delay={0.05}>
        <Tag id={id} lang="ur" dir="rtl" className={cn("mt-4 text-left font-urdu text-[clamp(2.1rem,6.5vw,4.25rem)] font-normal leading-[1.9] text-ink")}>
          <span aria-hidden className="mx-1 align-middle text-[0.6em]">🤍</span>
          جو اثاثہ ہیں ہمارا
        </Tag>
        <p className="font-display text-xl italic text-ink-soft sm:text-2xl">Our customers, in their own words.</p>
      </Reveal>
    </div>
  );
}
