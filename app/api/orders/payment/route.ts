import { NextResponse } from "next/server";
import { hasApiKeys, restAuthHeader, WC_ORIGIN } from "@/lib/woo";

/**
 * The customer says they have paid: add a private note to their WooCommerce order so the shop
 * sees it in WooCommerce → Orders. The order stays "On hold" until the shop checks the payment
 * arrived and moves it on. The order key (returned only to the browser that placed the order)
 * proves the request is about the caller's own order.
 */
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const text = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

const recent = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const hits = (recent.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  hits.push(now);
  recent.set(ip, hits);
  return hits.length > 10;
}

export async function POST(req: Request) {
  if (!hasApiKeys()) return NextResponse.json({ error: "orders-disabled" }, { status: 503 });
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (limited(ip)) return NextResponse.json({ error: "too-many-requests" }, { status: 429 });

  let body: { orderId?: number; orderKey?: string; method?: string; transaction?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "bad-request" }, { status: 400 });
  }
  const orderId = Number(body.orderId);
  const orderKey = text(body.orderKey, 64);
  if (!Number.isInteger(orderId) || orderId <= 0 || !orderKey) return NextResponse.json({ error: "bad-request" }, { status: 400 });

  const headers = { Authorization: restAuthHeader(), "Content-Type": "application/json" };
  try {
    const res = await fetch(`${WC_ORIGIN}/wp-json/wc/v3/orders/${orderId}?_fields=id,order_key,total`, { headers, cache: "no-store", signal: AbortSignal.timeout(15_000) });
    const order = await res.json();
    if (!res.ok || order.order_key !== orderKey) return NextResponse.json({ error: "not-found" }, { status: 404 });

    const method = text(body.method, 60) || "not stated";
    const transaction = text(body.transaction, 80);
    const note = `Customer says payment was sent via ${method} (Rs. ${Math.round(Number(order.total)).toLocaleString("en-PK")}).${transaction ? ` Transaction ID / sender: ${transaction}.` : ""} Please verify before processing.`;
    const noteRes = await fetch(`${WC_ORIGIN}/wp-json/wc/v3/orders/${orderId}/notes`, {
      method: "POST",
      headers,
      body: JSON.stringify({ note, customer_note: false }),
      cache: "no-store",
      signal: AbortSignal.timeout(15_000),
    });
    if (!noteRes.ok) return NextResponse.json({ error: "woocommerce-error" }, { status: 502 });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[orders/payment] WooCommerce unreachable:", (err as Error).message);
    return NextResponse.json({ error: "woocommerce-unreachable" }, { status: 502 });
  }
}
