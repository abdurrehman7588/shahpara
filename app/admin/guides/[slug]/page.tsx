import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCatalog } from "@/lib/woo";
import type { Guide } from "@/lib/content";
import { requireAdmin } from "@/lib/admin/guard";
import { readGuides, saveTarget } from "@/lib/admin/store";
import AdminShell from "@/components/admin/AdminShell";
import GuideForm, { type ProductOption } from "@/components/admin/GuideForm";

export const metadata: Metadata = { title: "Edit guide" };

const blank: Guide = {
  slug: "",
  title: "",
  description: "",
  intro: [""],
  sections: [{ heading: "", body: "", products: [] }],
  more: { href: "/shop", label: "See all gifts" },
  cover: "",
  published: "",
};

export default async function AdminGuidePage({ params }: { params: { slug: string } }) {
  requireAdmin();
  const isNew = params.slug === "new";
  const [catalog, guides] = await Promise.all([getCatalog(), readGuides()]);
  const guide = isNew ? blank : guides.find((g) => g.slug === decodeURIComponent(params.slug));
  if (!guide) notFound();

  const products: ProductOption[] = catalog.products.map((p) => ({ slug: p.slug, name: p.name, image: p.images[0]?.src ?? "" }));
  return (
    <AdminShell tab="guides">
      <Link href="/admin/guides" className="text-sm text-ink/70 hover:text-ink">
        ← All guides
      </Link>
      <h1 className="mt-4 font-display text-3xl">{isNew ? "New guide" : guide.title}</h1>
      {!isNew && !guide.hidden && (
        <p className="mt-1 text-sm text-ink/60">
          <Link href={`/guides/${guide.slug}`} target="_blank" className="underline underline-offset-4">
            View on the shop ↗
          </Link>
        </p>
      )}
      <GuideForm initial={guide} isNew={isNew} products={products} live={saveTarget() === "github"} />
    </AdminShell>
  );
}
