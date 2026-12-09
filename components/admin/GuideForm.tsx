"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import type { Guide, GuideSection } from "@/lib/content";
import { LIMITS, SLUG_PATTERN } from "@/lib/admin/validate";
import { Field, SaveBar, savedMessage, useUnsavedWarning } from "@/components/admin/ExtrasForm";
import { inputClass, quietButtonClass } from "@/components/admin/ui";

export type ProductOption = { slug: string; name: string; image: string };

const toSlug = (title: string) =>
  title
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);

function ProductPicker({ label, options, onPick }: { label: string; options: ProductOption[]; onPick: (slug: string) => void }) {
  return (
    <select
      aria-label={label}
      value=""
      onChange={(e) => e.target.value && onPick(e.target.value)}
      className={`${inputClass} max-w-sm`}
    >
      <option value="">{label}</option>
      {options.map((p) => (
        <option key={p.slug} value={p.slug}>
          {p.name}
        </option>
      ))}
    </select>
  );
}

function ProductChip({ product, slug, onRemove }: { product?: ProductOption; slug: string; onRemove: () => void }) {
  return (
    <li className="flex items-center gap-2 rounded-full border border-ink/15 bg-white py-1 pl-1 pr-3 text-sm">
      <span className="relative h-7 w-7 shrink-0 overflow-hidden rounded-full bg-paper-edge">
        {product?.image && <Image src={product.image} alt="" fill sizes="28px" className="object-cover" />}
      </span>
      <span className={product ? "" : "text-rose-deep"}>{product?.name ?? `${slug} (no longer in the shop)`}</span>
      <button type="button" onClick={onRemove} className="ml-1 text-ink/50 hover:text-rose-deep" aria-label={`Remove ${product?.name ?? slug}`}>
        ✕
      </button>
    </li>
  );
}

export default function GuideForm({ initial, isNew, products, live }: { initial: Guide; isNew: boolean; products: ProductOption[]; live: boolean }) {
  const router = useRouter();
  const [saved, setSaved] = useState(initial);
  const [g, setG] = useState(initial);
  const [slugTouched, setSlugTouched] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const dirty = JSON.stringify(g) !== JSON.stringify(saved);
  useUnsavedWarning(dirty);

  const bySlug = useMemo(() => new Map(products.map((p) => [p.slug, p])), [products]);
  // Products that share a name (e.g. two "Mini flower bouquet card") are told apart by their web address.
  const sorted = useMemo(() => {
    const seen = new Map<string, number>();
    products.forEach((p) => seen.set(p.name, (seen.get(p.name) ?? 0) + 1));
    return products
      .map((p) => (seen.get(p.name)! > 1 ? { ...p, name: `${p.name} (/product/${p.slug})` } : p))
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [products]);

  const update = (patch: Partial<Guide>) => {
    setG((prev) => ({ ...prev, ...patch }));
    setMessage("");
  };
  const setSection = (i: number, patch: Partial<GuideSection>) => update({ sections: g.sections.map((s, j) => (j === i ? { ...s, ...patch } : s)) });
  const moveSection = (i: number, by: number) => {
    const sections = [...g.sections];
    [sections[i], sections[i + by]] = [sections[i + by], sections[i]];
    update({ sections });
  };

  const slugOk = SLUG_PATTERN.test(g.slug);
  const cover = bySlug.get(g.cover);

  return (
    <form
      className="mt-8 space-y-10"
      onSubmit={async (e) => {
        e.preventDefault();
        setBusy(true);
        setError("");
        setMessage("");
        const res = await fetch("/api/admin/guides", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ guide: g, isNew }),
        }).catch(() => null);
        const body = await res?.json().catch(() => null);
        if (res?.ok && body?.guide) {
          if (isNew) {
            router.replace(`/admin/guides/${body.guide.slug}`);
            router.refresh();
            return;
          }
          setSaved(body.guide);
          setG(body.guide);
          setMessage(savedMessage(live));
        } else {
          setError(body?.error ?? "Couldn’t save. Check your connection and try again.");
        }
        setBusy(false);
      }}
    >
      <section className="space-y-5 rounded-lg border border-ink/10 bg-white p-5">
        <h2 className="font-display text-xl">Title and Google</h2>
        <Field
          label="Title"
          value={g.title}
          max={LIMITS.guideTitle}
          onChange={(title) => update(isNew && !slugTouched ? { title, slug: toSlug(title) } : { title })}
          placeholder="e.g. Graduation gift ideas"
        />
        {isNew ? (
          <label className="block">
            <span className="mb-1 block text-sm font-medium">Web address</span>
            <span className="flex items-center gap-1 text-sm">
              <span className="text-ink/60">/guides/</span>
              <input
                value={g.slug}
                onChange={(e) => {
                  setSlugTouched(true);
                  update({ slug: e.target.value.toLowerCase() });
                }}
                className={inputClass}
              />
            </span>
            <span className={`mt-1 block text-xs ${g.slug && !slugOk ? "text-rose-deep" : "text-ink/60"}`}>
              Lowercase letters, numbers and dashes. It can’t be changed after saving, so links to the guide keep working.
            </span>
          </label>
        ) : (
          <p className="text-sm text-ink/60">Web address: /guides/{g.slug} (fixed, so links to it keep working)</p>
        )}
        <Field
          label="Google description"
          value={g.description}
          max={LIMITS.guideDescription}
          onChange={(description) => update({ description })}
          multiline
          hint="The grey text under the title in Google results. One or two sentences saying what the reader will find."
        />
      </section>

      <section className="space-y-5 rounded-lg border border-ink/10 bg-white p-5">
        <h2 className="font-display text-xl">Introduction</h2>
        {g.intro.map((p, i) => (
          <div key={i} className="space-y-2">
            <Field label={`Paragraph ${i + 1}`} value={p} max={LIMITS.paragraph} multiline onChange={(v) => update({ intro: g.intro.map((x, j) => (j === i ? v : x)) })} />
            {g.intro.length > 1 && (
              <button type="button" className={`${quietButtonClass} text-rose-deep`} onClick={() => update({ intro: g.intro.filter((_, j) => j !== i) })}>
                Remove paragraph
              </button>
            )}
          </div>
        ))}
        <button type="button" className={quietButtonClass} onClick={() => update({ intro: [...g.intro, ""] })}>
          + Add a paragraph
        </button>
      </section>

      <section className="space-y-5 rounded-lg border border-ink/10 bg-white p-5">
        <div>
          <h2 className="font-display text-xl">Sections</h2>
          <p className="mt-1 text-sm text-ink/60">Each section has a heading, some text and the products shown under it (with their real photo and price).</p>
        </div>
        {g.sections.map((s, i) => (
          <fieldset key={i} className="space-y-4 rounded-md border border-ink/10 p-4">
            <legend className="px-1 text-sm font-medium">Section {i + 1}</legend>
            <Field label="Heading" value={s.heading} max={LIMITS.heading} onChange={(heading) => setSection(i, { heading })} />
            <Field label="Text" value={s.body} max={LIMITS.paragraph} multiline onChange={(body) => setSection(i, { body })} />
            <div>
              <p className="mb-2 text-sm font-medium">
                Products <span className="font-normal text-ink/50">({s.products.length}/{LIMITS.sectionProducts})</span>
              </p>
              {s.products.length > 0 && (
                <ul className="mb-3 flex flex-wrap gap-2">
                  {s.products.map((slug) => (
                    <ProductChip key={slug} slug={slug} product={bySlug.get(slug)} onRemove={() => setSection(i, { products: s.products.filter((x) => x !== slug) })} />
                  ))}
                </ul>
              )}
              {s.products.length < LIMITS.sectionProducts && (
                <ProductPicker
                  label="+ Add a product…"
                  options={sorted.filter((p) => !s.products.includes(p.slug))}
                  onPick={(slug) => setSection(i, { products: [...s.products, slug] })}
                />
              )}
            </div>
            <div className="flex gap-2">
              <button type="button" className={quietButtonClass} disabled={i === 0} onClick={() => moveSection(i, -1)}>
                ↑ Up
              </button>
              <button type="button" className={quietButtonClass} disabled={i === g.sections.length - 1} onClick={() => moveSection(i, 1)}>
                ↓ Down
              </button>
              {g.sections.length > 1 && (
                <button type="button" className={`${quietButtonClass} ml-auto text-rose-deep`} onClick={() => update({ sections: g.sections.filter((_, j) => j !== i) })}>
                  Remove section
                </button>
              )}
            </div>
          </fieldset>
        ))}
        {g.sections.length < LIMITS.sections && (
          <button type="button" className={quietButtonClass} onClick={() => update({ sections: [...g.sections, { heading: "", body: "", products: [] }] })}>
            + Add a section
          </button>
        )}
      </section>

      <section className="space-y-5 rounded-lg border border-ink/10 bg-white p-5">
        <h2 className="font-display text-xl">Cover, closing link and visibility</h2>
        <div>
          <p className="mb-2 text-sm font-medium">Cover photo</p>
          <div className="flex flex-wrap items-center gap-3">
            {cover && (
              <span className="relative h-16 w-16 overflow-hidden rounded bg-paper-edge">
                <Image src={cover.image} alt="" fill sizes="64px" className="object-cover" />
              </span>
            )}
            <select aria-label="Cover product" value={g.cover} onChange={(e) => update({ cover: e.target.value })} className={`${inputClass} max-w-sm`}>
              <option value="">Choose the product whose photo represents the guide…</option>
              {sorted.map((p) => (
                <option key={p.slug} value={p.slug}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1 block text-sm font-medium">Closing link goes to</span>
            <input value={g.more.href} onChange={(e) => update({ more: { ...g.more, href: e.target.value } })} className={inputClass} placeholder="/collections/eid" />
            <span className="mt-1 block text-xs text-ink/60">A page on this site, e.g. /occasions/eid or /shop</span>
          </label>
          <Field label="Closing link text" value={g.more.label} max={LIMITS.label} onChange={(label) => update({ more: { ...g.more, label } })} />
        </div>
        <label className="flex items-start gap-3">
          <input
            type="checkbox"
            checked={Boolean(g.hidden)}
            onChange={(e) => update({ hidden: e.target.checked || undefined })}
            className="mt-1 h-4 w-4 accent-stamp-deep"
          />
          <span className="text-sm">
            <span className="font-medium">Hide this guide</span>
            <span className="block text-ink/60">It stays saved here but disappears from the shop, the guides page and Google’s sitemap.</span>
          </span>
        </label>
      </section>

      <SaveBar dirty={dirty} busy={busy} message={message} error={error} />
    </form>
  );
}
