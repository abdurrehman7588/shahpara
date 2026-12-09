import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCatalog } from "@/lib/woo";
import { productHref } from "@/lib/catalog";
import { requireAdmin } from "@/lib/admin/guard";
import { readExtras, saveTarget } from "@/lib/admin/store";
import AdminShell from "@/components/admin/AdminShell";
import ExtrasForm from "@/components/admin/ExtrasForm";

export const metadata: Metadata = { title: "Edit product" };

export default async function AdminProductPage({ params }: { params: { id: string } }) {
  requireAdmin();
  const [catalog, extras] = await Promise.all([getCatalog(), readExtras()]);
  const product = catalog.products.find((p) => String(p.id) === params.id);
  if (!product) notFound();
  const photo = product.images[0];

  return (
    <AdminShell tab="products">
      <Link href="/admin" className="text-sm text-ink/70 hover:text-ink">
        ← All products
      </Link>
      <div className="mt-4 flex items-start gap-4">
        {photo && (
          <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-paper-edge">
            <Image src={photo.src} alt="" fill sizes="80px" className="object-cover" />
          </div>
        )}
        <div>
          <h1 className="font-display text-3xl">{product.name}</h1>
          <p className="mt-1 text-sm text-ink/60">
            Product #{product.id} ·{" "}
            <Link href={productHref(product)} target="_blank" className="underline underline-offset-4">
              View on the shop ↗
            </Link>
          </p>
        </div>
      </div>
      <ExtrasForm
        id={product.id}
        name={product.name}
        initial={extras[String(product.id)] ?? {}}
        live={saveTarget() === "github"}
      />
    </AdminShell>
  );
}
