import { NextResponse } from "next/server";
import { getCatalog } from "@/lib/woo";
import { readJson, refuse } from "@/lib/admin/request";
import { saveExtras, SaveError } from "@/lib/admin/store";
import { cleanExtras } from "@/lib/admin/validate";

/** Saves one product's subtitle, photo description, "Good to know" and questions. */
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const refused = refuse(req);
  if (refused) return refused;
  const body = await readJson(req);
  const id = Number(body?.id);
  const product = (await getCatalog()).products.find((p) => p.id === id);
  if (!product) return NextResponse.json({ error: "That product isn't in the shop." }, { status: 404 });
  const extras = cleanExtras(body?.extras);
  if (!extras.ok) return NextResponse.json({ error: extras.error }, { status: 400 });
  try {
    await saveExtras(id, extras.value, product.name);
  } catch (err) {
    const message = err instanceof SaveError ? err.message : "Saving failed. Please try again.";
    if (!(err instanceof SaveError)) console.error("[admin] extras save failed", err);
    return NextResponse.json({ error: message }, { status: 502 });
  }
  return NextResponse.json({ ok: true, extras: extras.value });
}
