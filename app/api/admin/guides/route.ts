import { NextResponse } from "next/server";
import { getCatalog } from "@/lib/woo";
import { readJson, refuse } from "@/lib/admin/request";
import { saveGuide, SaveError } from "@/lib/admin/store";
import { cleanGuide } from "@/lib/admin/validate";

/** Adds or updates one gift guide. */
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const refused = refuse(req);
  if (refused) return refused;
  const body = await readJson(req);
  const catalog = await getCatalog();
  const guide = cleanGuide(body?.guide, (slug) => Boolean(catalog.getProduct(slug)));
  if (!guide.ok) return NextResponse.json({ error: guide.error }, { status: 400 });
  try {
    await saveGuide(guide.value, body?.isNew === true);
  } catch (err) {
    const message = err instanceof SaveError ? err.message : "Saving failed. Please try again.";
    if (!(err instanceof SaveError)) console.error("[admin] guide save failed", err);
    return NextResponse.json({ error: message }, { status: err instanceof SaveError ? 409 : 502 });
  }
  return NextResponse.json({ ok: true, guide: guide.value });
}
