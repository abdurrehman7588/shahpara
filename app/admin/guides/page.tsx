import type { Metadata } from "next";
import Link from "next/link";
import { requireAdmin } from "@/lib/admin/guard";
import { readGuides } from "@/lib/admin/store";
import AdminShell from "@/components/admin/AdminShell";
import { buttonClass } from "@/components/admin/ui";

export const metadata: Metadata = { title: "Gift guides" };

export default async function AdminGuidesPage() {
  requireAdmin();
  const guides = await readGuides();
  return (
    <AdminShell tab="guides">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl">Gift guides</h1>
          <p className="mt-2 max-w-2xl text-sm text-ink/70">The articles at /guides that help shoppers choose — and help Google find the shop.</p>
        </div>
        <Link href="/admin/guides/new" className={buttonClass}>
          + New guide
        </Link>
      </div>
      <ul className="mt-6 divide-y divide-ink/10 overflow-hidden rounded-lg border border-ink/10 bg-white">
        {guides.map((g) => (
          <li key={g.slug}>
            <Link href={`/admin/guides/${g.slug}`} className="flex items-center gap-4 px-4 py-3 hover:bg-paper-deep">
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{g.title}</p>
                <p className="truncate text-sm text-ink/60">/guides/{g.slug}</p>
              </div>
              <span
                className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${g.hidden ? "bg-paper-edge text-ink/70" : "bg-emerald-50 text-emerald-800"}`}
              >
                {g.hidden ? "Hidden" : "On the site"}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </AdminShell>
  );
}
