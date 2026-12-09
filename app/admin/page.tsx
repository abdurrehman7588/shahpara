import type { Metadata } from "next";
import { getCatalog } from "@/lib/woo";
import { requireAdmin } from "@/lib/admin/guard";
import { readExtras } from "@/lib/admin/store";
import { extrasStatus } from "@/lib/admin/status";
import AdminShell from "@/components/admin/AdminShell";
import ProductList, { type ProductRow } from "@/components/admin/ProductList";

export const metadata: Metadata = { title: { absolute: "Products · Shahpara editor" } };

export default async function AdminProductsPage() {
  requireAdmin();
  const [catalog, extras] = await Promise.all([getCatalog(), readExtras()]);
  const rows: ProductRow[] = catalog.products.map((p) => {
    const x = extras[String(p.id)];
    return {
      id: p.id,
      name: p.name,
      subtitle: x?.subtitle ?? "",
      image: p.images[0]?.src ?? "",
      status: extrasStatus(x),
    };
  });
  return (
    <AdminShell tab="products">
      <h1 className="font-display text-3xl">Products</h1>
      <p className="mt-2 max-w-2xl text-sm text-ink/70">
        The extra text shown on each product page: the subtitle under the name, the photo description for Google and screen readers,
        “Good to know” and questions. Names, prices and photos are still edited in WordPress.
      </p>
      {!catalog.live && (
        <p className="mt-4 rounded-md bg-stamp-light/40 p-3 text-sm">
          WordPress couldn’t be reached, so this list is from the last saved copy of the shop and may miss new products.
        </p>
      )}
      <ProductList rows={rows} />
    </AdminShell>
  );
}
