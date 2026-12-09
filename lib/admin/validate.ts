/**
 * Checks and tidies what the editor sends before it is saved: trims text, drops empty fields,
 * caps lengths and only lets guides point at products and pages that exist.
 * Returns the cleaned value, or a message for the owner.
 */
import type { ProductExtras } from "@/lib/extras";
import type { Guide } from "@/lib/content";

export const LIMITS = {
  subtitle: 90,
  alt: 160,
  perfectFor: 200,
  suits: 200,
  personalise: 300,
  question: 160,
  answer: 600,
  qaCount: 8,
  guideTitle: 80,
  guideDescription: 160,
  paragraph: 1200,
  heading: 100,
  sections: 10,
  sectionProducts: 8,
  label: 80,
} as const;

type Result<T> = { ok: true; value: T } | { ok: false; error: string };

const text = (v: unknown) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim() : "");

function within(value: string, max: number, label: string) {
  return value.length > max ? `${label} is too long (${value.length} of ${max} characters).` : null;
}

export function cleanExtras(input: unknown): Result<ProductExtras> {
  const x = (input ?? {}) as Record<string, unknown>;
  const out: ProductExtras = {};
  const fields = [
    ["subtitle", "Subtitle"],
    ["alt", "Photo description"],
    ["perfectFor", "Perfect for"],
    ["suits", "Suits"],
    ["personalise", "You can personalise"],
  ] as const;
  for (const [key, label] of fields) {
    const value = text(x[key]);
    const problem = within(value, LIMITS[key], label);
    if (problem) return { ok: false, error: problem };
    if (value) out[key] = value;
  }
  const qa = Array.isArray(x.qa) ? x.qa : [];
  const pairs: { q: string; a: string }[] = [];
  for (const item of qa) {
    const q = text((item as { q?: unknown })?.q);
    const a = text((item as { a?: unknown })?.a);
    if (!q && !a) continue;
    if (!q || !a) return { ok: false, error: "Each question needs an answer (or remove it)." };
    const problem = within(q, LIMITS.question, "A question") ?? within(a, LIMITS.answer, "An answer");
    if (problem) return { ok: false, error: problem };
    pairs.push({ q, a });
  }
  if (pairs.length > LIMITS.qaCount) return { ok: false, error: `At most ${LIMITS.qaCount} questions.` };
  if (pairs.length) out.qa = pairs;
  return { ok: true, value: out };
}

export const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function cleanGuide(input: unknown, isProduct: (slug: string) => boolean): Result<Guide> {
  const g = (input ?? {}) as Record<string, unknown>;
  const slug = text(g.slug).toLowerCase();
  if (!SLUG_PATTERN.test(slug) || slug.length > 80)
    return { ok: false, error: "The web address may only use lowercase letters, numbers and dashes." };

  const title = text(g.title);
  const description = text(g.description);
  if (!title) return { ok: false, error: "The guide needs a title." };
  if (!description) return { ok: false, error: "The guide needs a Google description." };
  const problem = within(title, LIMITS.guideTitle, "The title") ?? within(description, LIMITS.guideDescription, "The Google description");
  if (problem) return { ok: false, error: problem };

  const intro = (Array.isArray(g.intro) ? g.intro : []).map(text).filter(Boolean);
  if (!intro.length) return { ok: false, error: "The guide needs at least one intro paragraph." };
  for (const p of intro) {
    const tooLong = within(p, LIMITS.paragraph, "An intro paragraph");
    if (tooLong) return { ok: false, error: tooLong };
  }

  const known = (slugs: unknown) => (Array.isArray(slugs) ? slugs.map(text).filter(isProduct) : []);
  const sections = [];
  for (const s of Array.isArray(g.sections) ? g.sections : []) {
    const section = s as Record<string, unknown>;
    const heading = text(section.heading);
    const body = text(section.body);
    const products = Array.from(new Set(known(section.products)));
    if (!heading && !body && !products.length) continue;
    if (!heading || !body) return { ok: false, error: "Each section needs a heading and some text." };
    const tooLong = within(heading, LIMITS.heading, "A section heading") ?? within(body, LIMITS.paragraph, "A section's text");
    if (tooLong) return { ok: false, error: tooLong };
    if (products.length > LIMITS.sectionProducts) return { ok: false, error: `At most ${LIMITS.sectionProducts} products per section.` };
    sections.push({ heading, body, products });
  }
  if (!sections.length) return { ok: false, error: "The guide needs at least one section." };
  if (sections.length > LIMITS.sections) return { ok: false, error: `At most ${LIMITS.sections} sections.` };

  const cover = text(g.cover);
  if (!isProduct(cover)) return { ok: false, error: "Choose a cover product." };

  const more = (g.more ?? {}) as Record<string, unknown>;
  const href = text(more.href);
  const label = text(more.label);
  // Only links within this site, e.g. /collections/eid — never to another website.
  if (!/^\/[a-z0-9\-/]*$/i.test(href) || href.startsWith("//"))
    return { ok: false, error: "The closing link must be a page on this site, starting with /." };
  if (!label) return { ok: false, error: "The closing link needs a label." };
  const labelTooLong = within(label, LIMITS.label, "The closing link's label");
  if (labelTooLong) return { ok: false, error: labelTooLong };

  const published = /^\d{4}-\d{2}-\d{2}$/.test(text(g.published)) ? text(g.published) : new Date().toISOString().slice(0, 10);

  return {
    ok: true,
    value: {
      slug,
      title,
      description,
      intro,
      sections,
      more: { href, label },
      cover,
      published,
      ...(g.hidden === true ? { hidden: true } : {}),
    },
  };
}
