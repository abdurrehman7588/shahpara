/**
 * Google Analytics 4 (browser only).
 *
 * Tracking is off until NEXT_PUBLIC_GA_ID is set to the property's Measurement ID ("G-XXXXXXXXXX"),
 * and it never runs in local development. Page views are counted by Analytics itself; this file adds
 * the shop events (product viewed, added to cart, checkout started, order placed).
 *
 * Only product and order figures are sent — never a customer's name, phone, email, address, or
 * anything they typed to personalise a gift.
 */
import type { CartItem } from "@/lib/order";

const id = process.env.NEXT_PUBLIC_GA_ID?.trim() ?? "";
/** The Measurement ID, or "" when analytics is switched off. */
export const GA_ID = /^G-[A-Z0-9]+$/.test(id) && process.env.NODE_ENV === "production" ? id : "";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __gaReady?: boolean;
  }
}

/**
 * Sets up the queue Analytics reads from. Safe to call any number of times, and before the
 * Analytics script itself has loaded: events wait in the queue until it arrives.
 */
export function ensureAnalytics() {
  if (!GA_ID || typeof window === "undefined") return false;
  if (!window.__gaReady) {
    window.__gaReady = true;
    window.dataLayer = window.dataLayer ?? [];
    // Analytics expects the raw `arguments` object in the queue, not an array.
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    };
    window.gtag("js", new Date());
    window.gtag("config", GA_ID);
  }
  return true;
}

function track(event: string, params: Record<string, unknown>) {
  if (ensureAnalytics()) window.gtag!("event", event, params);
}

type Line = { id: number; name: string; price: number; quantity: number; variant?: string };

const toItem = (l: Line) => ({ item_id: String(l.id), item_name: l.name, item_brand: "Shahpara", item_variant: l.variant, price: l.price, quantity: l.quantity });
const fromCart = (i: CartItem): Line => ({ id: i.productId, name: i.name, price: i.unitPrice, quantity: i.quantity, variant: i.variation?.label });
const sum = (lines: Line[]) => lines.reduce((t, l) => t + l.price * l.quantity, 0);

/** A product page was opened. */
export function trackViewItem(product: { id: number; name: string; price: number }) {
  const line: Line = { id: product.id, name: product.name, price: product.price, quantity: 1 };
  track("view_item", { currency: "PKR", value: line.price, items: [toItem(line)] });
}

export function trackAddToCart(item: CartItem) {
  const line = fromCart(item);
  track("add_to_cart", { currency: "PKR", value: sum([line]), items: [toItem(line)] });
}

export function trackBeginCheckout(items: CartItem[]) {
  const lines = items.map(fromCart);
  track("begin_checkout", { currency: "PKR", value: sum(lines), items: lines.map(toItem) });
}

/** An order was placed (payment by bank transfer follows). `total` includes delivery. */
export function trackPurchase(order: { reference: string; items: CartItem[]; total: number; shipping: number }) {
  track("purchase", { transaction_id: order.reference, currency: "PKR", value: order.total, shipping: order.shipping, items: order.items.map(fromCart).map(toItem) });
}
