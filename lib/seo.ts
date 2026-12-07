import type { Metadata } from "next";
import { site } from "@/lib/site";

/**
 * Where this deployment actually answers. Share images go through Next's image optimiser,
 * which only exists on the deployment itself — so before the site moves to its own domain
 * the links must point at the Vercel address, and afterwards at the real one. Vercel sets
 * VERCEL_PROJECT_PRODUCTION_URL to whichever is current.
 */
const assetOrigin = process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : site.url;

const DEFAULT_IMAGE_ALT = "A flat-lay of Shahpara’s handmade cards, frames and gifts";

/**
 * A photo sized for link previews (WhatsApp, Facebook, X). Product photos in WordPress can be
 * several megabytes, which WhatsApp silently drops; this serves a 1200px-wide compressed copy.
 */
export function shareImage(src: string) {
  return `${assetOrigin}/_next/image?url=${encodeURIComponent(src)}&w=1200&q=75`;
}

/** One line of plain text, cut at a word boundary — for meta descriptions. */
export function clip(text: string, max = 155) {
  const flat = text.replace(/\s+/g, " ").trim();
  if (flat.length <= max) return flat;
  const cut = flat.slice(0, max - 1);
  const space = cut.lastIndexOf(" ");
  return `${(space > max * 0.6 ? cut.slice(0, space) : cut).replace(/[\s,;:.–—-]+$/, "")}…`;
}

type PageMeta = {
  /** Page title; " · Shahpara" is added unless `absoluteTitle` is set. */
  title: string;
  absoluteTitle?: boolean;
  description: string;
  /** Path of the page on the site, e.g. "/shop". Used for the canonical link and og:url. */
  path: string;
  image?: string;
  imageAlt?: string;
};

/**
 * Title, description, canonical link, Open Graph and Twitter tags for one page.
 * Every indexable page calls this so its link preview describes that page (Next.js replaces,
 * rather than merges, Open Graph settings — a page that sets only part of them loses the rest).
 */
export function pageMeta({ title, absoluteTitle, description, path, image, imageAlt }: PageMeta): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} · ${site.name}`;
  const desc = clip(description);
  const img = { url: shareImage(image ?? site.heroImages[0]), alt: imageAlt ?? DEFAULT_IMAGE_ALT };
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description: desc,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: site.name, locale: "en_PK", url: path, title: fullTitle, description: desc, images: [img] },
    twitter: { card: "summary_large_image", title: fullTitle, description: desc, images: [img] },
  };
}

/** Serialises structured data for a <script type="application/ld+json"> tag. */
export function jsonLd(data: unknown) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}

export const ORGANIZATION_ID = `${site.url}/#organization`;
export const WEBSITE_ID = `${site.url}/#website`;
