"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { ExtrasStatus } from "@/lib/admin/status";
import { inputClass } from "@/components/admin/ui";

export type ProductRow = { id: number; name: string; subtitle: string; image: string; status: ExtrasStatus };

const badge: Record<ExtrasStatus, { label: string; className: string }> = {
  done: { label: "Complete", className: "bg-emerald-50 text-emerald-800" },
  partial: { label: "Partly done", className: "bg-amber-50 text-amber-800" },
  none: { label: "No extras yet", className: "bg-rose-wash text-rose-deep" },
};

export default function ProductList({ rows }: { rows: ProductRow[] }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "todo">("all");
  const counts = useMemo(() => ({ todo: rows.filter((r) => r.status !== "done").length }), [rows]);

  const shown = rows.filter((r) => {
    if (filter === "todo" && r.status === "done") return false;
    const q = query.trim().toLowerCase();
    return !q || r.name.toLowerCase().includes(q) || r.subtitle.toLowerCase().includes(q);
  });

  return (
    <div className="mt-6">
      <div className="flex flex-wrap items-center gap-3">
        <input
          type="search"
          placeholder="Search products…"
          aria-label="Search products"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className={`${inputClass} max-w-xs`}
        />
        <div className="flex rounded-md border border-ink/20 bg-white p-0.5 text-sm" role="group" aria-label="Show">
          {(["all", "todo"] as const).map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={`rounded px-3 py-1 ${filter === f ? "bg-stamp-deep text-white" : "text-ink/70"}`}
            >
              {f === "all" ? `All (${rows.length})` : `Needs work (${counts.todo})`}
            </button>
          ))}
        </div>
      </div>

      <ul className="mt-4 divide-y divide-ink/10 overflow-hidden rounded-lg border border-ink/10 bg-white">
        {shown.map((r) => (
          <li key={r.id}>
            <Link href={`/admin/products/${r.id}`} className="flex items-center gap-4 px-4 py-3 hover:bg-paper-deep">
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded bg-paper-edge">
                {r.image && <Image src={r.image} alt="" fill sizes="48px" className="object-cover" />}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{r.name}</p>
                <p className="truncate text-sm text-ink/60">{r.subtitle || "No subtitle"}</p>
              </div>
              <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${badge[r.status].className}`}>{badge[r.status].label}</span>
            </Link>
          </li>
        ))}
        {!shown.length && <li className="px-4 py-8 text-center text-sm text-ink/60">No products match.</li>}
      </ul>
    </div>
  );
}
