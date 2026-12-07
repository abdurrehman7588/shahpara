"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Check, CheckCircle2, Copy, Landmark, MessageCircle, Smartphone } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useStore } from "@/components/providers/StoreProvider";
import CartLines from "@/components/cart/CartLines";
import { ButtonLink } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/shop/PageHeader";
import { orderMessage, orderReference, type Customer, type CartItem, type PaymentSent } from "@/lib/order";
import { DELIVERY_FEE, deliveryNotes, formatPrice, paymentAccounts, whatsappLink } from "@/lib/site";
import { EASE } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";
import { trackBeginCheckout, trackPurchase } from "@/lib/analytics";

const empty: Customer = { name: "", phone: "", email: "", address: "", city: "Lahore", notes: "", sendToRecipient: false, recipientName: "", recipientPhone: "", recipientAddress: "" };
const DRAFT_KEY = "shahpara:checkout:v1";

/** An order that has been placed. orderId/orderKey are set when it was saved in WooCommerce. */
type Placed = { reference: string; items: CartItem[]; total: number; customer: Customer; orderId?: number; orderKey?: string };
const PLACED_KEY = "shahpara:placed:v1";

/**
 * Checkout: the customer's details → the order is saved in WooCommerce ("On hold") → a payment
 * screen with Shahpara's bank / Easypaisa / JazzCash details → "I've sent the payment" adds a
 * note to the order and opens WhatsApp (with the full order) to send the payment screenshot.
 */
export default function CheckoutView() {
  const { items, subtotal, ready, clear } = useStore();
  const [c, setC] = useState<Customer>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Customer, string>>>({});
  const [agreed, setAgreed] = useState(false);
  const [placed, setPlaced] = useState<Placed | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Analytics: "checkout started", once per visit to this page with something in the cart.
  const reportedStart = useRef(false);
  useEffect(() => {
    if (!ready || reportedStart.current || items.length === 0) return;
    reportedStart.current = true;
    trackBeginCheckout(items);
  }, [ready, items]);

  useEffect(() => {
    try {
      const p = sessionStorage.getItem(PLACED_KEY);
      if (p) setPlaced(JSON.parse(p));
    } catch {
      /* ignore */
    }
  }, []);
  useEffect(() => {
    try {
      const d = localStorage.getItem(DRAFT_KEY);
      if (d) setC({ ...empty, ...JSON.parse(d) });
    } catch {
      /* ignore */
    }
  }, []);
  useEffect(() => {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(c));
    } catch {
      /* ignore */
    }
  }, [c]);

  const set = <K extends keyof Customer>(k: K, v: Customer[K]) => {
    setC((x) => ({ ...x, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const validate = () => {
    const e: typeof errors = {};
    if (!c.name.trim()) e.name = "Please enter your name.";
    if (!/^\+?[0-9\s-]{10,15}$/.test(c.phone.trim())) e.phone = "Please enter a phone number we can reach on WhatsApp, e.g. 0300 1234567.";
    if (c.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.email.trim())) e.email = "That email address doesn’t look right.";
    if (!c.address.trim()) e.address = "Please enter a delivery address.";
    if (!c.city.trim()) e.city = "Please enter your city.";
    if (c.sendToRecipient) {
      if (!c.recipientName.trim()) e.recipientName = "Who is it for?";
      if (!c.recipientAddress.trim()) e.recipientAddress = "Where should we send it?";
    }
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) requestAnimationFrame(() => document.getElementById(`co-${first}`)?.focus());
    return !first;
  };

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (submitting || !validate() || !agreed) return;
    setSubmitting(true);

    let next: Placed = { reference: orderReference(), items, total: subtotal + DELIVERY_FEE, customer: c };
    // Save the order in WooCommerce. If that fails, the customer can still pay and send the
    // full order on WhatsApp from the next screen, as before.
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items, customer: c, reference: next.reference }),
        signal: AbortSignal.timeout(25_000),
      });
      if (res.ok) {
        const data: { orderId: number; orderKey: string; orderNumber: string; unitPrices: number[] } = await res.json();
        const lines = items.map((item, i) => ({ ...item, unitPrice: data.unitPrices[i] ?? item.unitPrice }));
        next = { ...next, reference: `#${data.orderNumber}`, items: lines, total: lines.reduce((t, i) => t + i.unitPrice * i.quantity, 0) + DELIVERY_FEE, orderId: data.orderId, orderKey: data.orderKey };
      }
    } catch {
      /* fall back to WhatsApp only */
    }

    setPlaced(next);
    setSubmitting(false);
    trackPurchase({ reference: next.reference, items: next.items, total: next.total, shipping: DELIVERY_FEE });
    clear();
    try {
      sessionStorage.setItem(PLACED_KEY, JSON.stringify(next));
      localStorage.removeItem(DRAFT_KEY);
    } catch {
      /* ignore */
    }
    window.scrollTo({ top: 0 });
  };

  if (placed) return <PaymentFlow placed={placed} />;

  return (
    <section className="container-site pb-28 pt-8 sm:pt-12">
      <Breadcrumbs crumbs={[{ href: "/cart", label: "Cart" }, { label: "Checkout" }]} />
      <h1 className="mt-8 text-display-lg">Checkout</h1>

      {ready && items.length === 0 ? (
        <div className="mt-12">
          <p className="font-display text-2xl">Your cart is empty.</p>
          <ButtonLink href="/shop" className="mt-6">
            Browse the shop
          </ButtonLink>
        </div>
      ) : (
        <form onSubmit={submit} noValidate className="mt-12 grid gap-14 lg:grid-cols-12">
          <div className="space-y-14 lg:col-span-7">
            <Step n="01" title="Your details">
              <div className="grid gap-x-6 gap-y-7 sm:grid-cols-2">
                <Field id="name" label="Full name" value={c.name} onChange={(v) => set("name", v)} error={errors.name} autoComplete="name" required />
                <Field id="phone" label="Phone (WhatsApp)" value={c.phone} onChange={(v) => set("phone", v)} error={errors.phone} autoComplete="tel" inputMode="tel" required />
                <Field id="email" label="Email (optional)" value={c.email} onChange={(v) => set("email", v)} error={errors.email} autoComplete="email" type="email" className="sm:col-span-2" />
              </div>
            </Step>

            <Step n="02" title="Delivery">
              <div className="grid gap-x-6 gap-y-7 sm:grid-cols-3">
                <Field id="address" label="Address" value={c.address} onChange={(v) => set("address", v)} error={errors.address} autoComplete="street-address" required className="sm:col-span-2" />
                <Field id="city" label="City" value={c.city} onChange={(v) => set("city", v)} error={errors.city} autoComplete="address-level2" required />
              </div>
              <p className="mt-4 text-xs text-ink-mute">Delivery is a flat {formatPrice(DELIVERY_FEE)} on every order.</p>

              <label className="mt-8 flex cursor-pointer items-start gap-3 text-sm">
                <input type="checkbox" checked={c.sendToRecipient} onChange={(e) => set("sendToRecipient", e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-stamp" />
                <span>
                  <span className="font-semibold">Send it directly to the recipient</span>
                  <span className="block text-ink-mute">We’ll deliver the gift to them instead of you.</span>
                </span>
              </label>
              <AnimatePresence initial={false}>
                {c.sendToRecipient && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease: EASE }} className="overflow-hidden">
                    <div className="grid gap-x-6 gap-y-7 pt-8 sm:grid-cols-2">
                      <Field id="recipientName" label="Recipient’s name" value={c.recipientName} onChange={(v) => set("recipientName", v)} error={errors.recipientName} required />
                      <Field id="recipientPhone" label="Recipient’s phone (optional)" value={c.recipientPhone} onChange={(v) => set("recipientPhone", v)} inputMode="tel" />
                      <Field id="recipientAddress" label="Recipient’s address & city" value={c.recipientAddress} onChange={(v) => set("recipientAddress", v)} error={errors.recipientAddress} required className="sm:col-span-2" />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </Step>

            <Step n="03" title="Notes for us">
              <label htmlFor="co-notes" className="field-label">
                Anything else? (optional)
              </label>
              <textarea id="co-notes" rows={3} value={c.notes} onChange={(e) => set("notes", e.target.value)} className="field resize-y" placeholder="Delivery date you need it by, colours, special instructions…" maxLength={800} />
            </Step>

            <Step n="04" title="Payment">
              <div className="flex gap-4 rounded-sm border border-ink/15 p-5">
                <Landmark className="mt-0.5 h-5 w-5 shrink-0 text-turmeric" strokeWidth={1.5} aria-hidden />
                <div className="text-sm">
                  <p className="font-semibold">Bank transfer, Easypaisa or JazzCash</p>
                  <p className="mt-1 text-ink-soft">After you place your order, we’ll show the account details. Send the payment, then tap “I’ve sent the payment” and share the screenshot on WhatsApp.</p>
                </div>
              </div>
            </Step>
          </div>

          <aside className="lg:col-span-5">
            <div className="sticky top-[calc(var(--header-h)+2rem)] bg-paper-deep/70 p-6 sm:p-8">
              <p className="font-display text-2xl">Your order</p>
              <div className="mt-2 max-h-[22rem] overflow-y-auto" data-lenis-prevent>
                <CartLines compact readOnly />
              </div>
              <dl className="mt-4 space-y-3 border-t border-ink/10 pt-5 text-sm">
                <div className="flex justify-between">
                  <dt className="text-ink-soft">Subtotal</dt>
                  <dd className="tabular-nums">{formatPrice(subtotal)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-ink-soft">Delivery</dt>
                  <dd className="tabular-nums">{formatPrice(DELIVERY_FEE)}</dd>
                </div>
                <div className="flex justify-between border-t border-ink/10 pt-4">
                  <dt className="font-semibold">Total</dt>
                  <dd className="font-display text-2xl tabular-nums">{formatPrice(subtotal + DELIVERY_FEE)}</dd>
                </div>
              </dl>

              <label className="mt-6 flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-ink-soft">
                <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="mt-0.5 h-4 w-4 shrink-0 accent-stamp" required />
                <span>
                  I’ve read the{" "}
                  <Link href="/about-us#terms" className="link-underline font-semibold text-ink" target="_blank">
                    ordering terms
                  </Link>{" "}
                  and checked my names, captions and dates for spelling.
                </span>
              </label>

              <button type="submit" disabled={submitting || !agreed || !ready || items.length === 0} aria-busy={submitting} className="mt-6 flex h-14 w-full items-center justify-center gap-2 rounded-full bg-stamp text-sm font-semibold text-paper-bright transition-colors hover:bg-stamp-deep disabled:cursor-not-allowed disabled:opacity-45">
                <Landmark className="h-4 w-4" /> {submitting ? "Placing your order…" : "Place order"}
              </button>
              <p className="mt-3 text-center text-xs text-ink-mute">Next: the payment details for your order.</p>
            </div>
          </aside>
        </form>
      )}
    </section>
  );
}

function Step({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <fieldset>
      <legend className="mb-8 flex items-baseline gap-4">
        <span className="label tabular-nums text-turmeric-text">{n}</span>
        <span className="font-display text-3xl">{title}</span>
      </legend>
      {children}
    </fieldset>
  );
}

function Field({ id, label, value, onChange, error, required, className, ...rest }: { id: string; label: string; value: string; onChange: (v: string) => void; error?: string; required?: boolean; className?: string } & Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange" | "value" | "id">) {
  return (
    <div className={className}>
      <label htmlFor={`co-${id}`} className="field-label">
        {label} {required && <span className="text-rose-deep">*</span>}
      </label>
      <input id={`co-${id}`} value={value} onChange={(e) => onChange(e.target.value)} aria-invalid={!!error} aria-describedby={error ? `co-${id}-e` : undefined} required={required} className={cn("field", error && "border-rose-deep")} {...rest} />
      {error && (
        <p id={`co-${id}-e`} className="mt-1.5 text-xs text-rose-deep">
          {error}
        </p>
      )}
    </div>
  );
}

/** After the order is placed: payment details, then a confirmation once the customer has paid. */
function PaymentFlow({ placed }: { placed: Placed }) {
  const [method, setMethod] = useState(paymentAccounts[0]?.method ?? "Bank transfer");
  const [transaction, setTransaction] = useState("");
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState<null | { link: string }>(null);
  const firstName = placed.customer.name.split(" ")[0];

  const finish = () => {
    try {
      sessionStorage.removeItem(PLACED_KEY);
    } catch {
      /* ignore */
    }
  };

  const paymentSent = async () => {
    if (sending) return;
    setSending(true);
    // Open WhatsApp's tab while we still have the tap, then point it at the message.
    const tab = window.open("", "_blank");
    if (tab) tab.opener = null;
    const payment: PaymentSent = { method, transaction: transaction.trim() };
    if (placed.orderId && placed.orderKey) {
      try {
        await fetch("/api/orders/payment", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ orderId: placed.orderId, orderKey: placed.orderKey, ...payment }),
          signal: AbortSignal.timeout(20_000),
        });
      } catch {
        /* the WhatsApp message still tells the shop */
      }
    }
    const link = whatsappLink(orderMessage(placed.items, placed.customer, placed.reference, payment));
    if (tab) tab.location.href = link;
    setDone({ link });
    setSending(false);
    finish();
    window.scrollTo({ top: 0 });
  };

  if (done) {
    return (
      <section className="container-site flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
        <motion.div initial={{ scale: 0.6, opacity: 0, rotate: -12 }} animate={{ scale: 1, opacity: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 260, damping: 18 }}>
          <CheckCircle2 className="h-14 w-14 text-stamp" strokeWidth={1.2} />
        </motion.div>
        <p className="label mt-8">Order {placed.reference} · {formatPrice(placed.total)}</p>
        <h1 className="mt-4 text-display-md">Thank you{firstName ? `, ${firstName}` : ""} — your order is confirmed.</h1>
        <p className="mt-5 max-w-lg text-lg leading-relaxed text-ink-soft">
          WhatsApp has opened with your order. <strong className="font-semibold text-ink">Attach your payment screenshot and press send.</strong> We’ll verify the payment and start making your order.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <a href={done.link} target="_blank" rel="noopener noreferrer" className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-stamp px-8 text-sm font-semibold text-paper-bright hover:bg-stamp-deep">
            <MessageCircle className="h-4 w-4" /> WhatsApp didn’t open? Send it here
          </a>
          <ButtonLink href="/shop" variant="outline" arrow={false}>
            Keep browsing
          </ButtonLink>
        </div>
        <ul className="mt-12 max-w-md space-y-1 text-xs text-ink-mute">
          {deliveryNotes.slice(0, 2).map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      </section>
    );
  }

  const payLater = whatsappLink(orderMessage(placed.items, placed.customer, placed.reference));
  return (
    <section className="container-site pb-28 pt-8 sm:pt-12">
      <Breadcrumbs crumbs={[{ label: "Checkout" }, { label: "Payment" }]} />
      <div className="mx-auto mt-8 max-w-2xl">
        <p className="label text-turmeric-text">Order {placed.reference} {placed.orderId ? "· saved" : ""}</p>
        <h1 className="mt-3 text-display-md">Complete your payment</h1>
        <div className="mt-6 flex items-baseline justify-between gap-4 border-y border-ink/10 py-5">
          <span className="text-ink-soft">Amount to send</span>
          <span className="font-display text-3xl tabular-nums sm:text-4xl">{formatPrice(placed.total)}</span>
        </div>
        <p className="mt-3 text-xs text-ink-mute">Includes flat delivery of {formatPrice(DELIVERY_FEE)}.</p>

        <p className="mt-8 text-sm font-semibold">Send it to any one of these accounts:</p>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2">
          {paymentAccounts.map((a) => {
            const selected = method === a.method;
            const Icon = a.method.toLowerCase().includes("bank") ? Landmark : Smartphone;
            return (
              <li key={a.method}>
                <label className={cn("block cursor-pointer rounded-md border p-5 transition-colors", selected ? "border-stamp bg-paper-deep/60" : "border-ink/15 hover:border-ink/30")}>
                  <span className="flex items-center gap-3">
                    <input type="radio" name="pay-method" checked={selected} onChange={() => setMethod(a.method)} className="h-4 w-4 accent-stamp" />
                    <Icon className="h-4 w-4 text-turmeric" strokeWidth={1.5} aria-hidden />
                    <span className="font-semibold">{a.method}</span>
                  </span>
                  <dl className="mt-4 space-y-2 text-sm">
                    <Detail label={a.method.toLowerCase().includes("bank") ? "Bank" : "Service"} value={a.provider} />
                    <Detail label="Account title" value={a.title} copy />
                    <Detail label={a.numberLabel} value={a.number} copy mono />
                  </dl>
                </label>
              </li>
            );
          })}
        </ul>
        <p className="mt-4 rounded-sm bg-paper-deep px-4 py-3 text-sm text-ink-soft">
          Please write <strong className="font-semibold text-ink">{placed.reference}</strong> in the payment description, if your app allows it.
        </p>

        <div className="mt-8">
          <label htmlFor="pay-txn" className="field-label">
            Transaction ID or sender’s name (optional)
          </label>
          <input id="pay-txn" value={transaction} onChange={(e) => setTransaction(e.target.value)} maxLength={80} className="field" placeholder="e.g. TID 1234567890 or the name on the account" autoComplete="off" />
        </div>

        <button type="button" onClick={paymentSent} disabled={sending} aria-busy={sending} className="mt-8 flex h-14 w-full items-center justify-center gap-2 rounded-full bg-stamp text-sm font-semibold text-paper-bright transition-colors hover:bg-stamp-deep disabled:opacity-60">
          <Check className="h-4 w-4" /> {sending ? "Confirming…" : "I’ve sent the payment"}
        </button>
        <p className="mt-3 text-center text-xs text-ink-mute">Opens WhatsApp so you can send us the payment screenshot.</p>
        <p className="mt-6 text-center text-sm">
          <a href={payLater} target="_blank" rel="noopener noreferrer" onClick={finish} className="link-underline text-ink-soft">
            I’ll pay later — send my order on WhatsApp
          </a>
        </p>
      </div>
    </section>
  );
}

function Detail({ label, value, copy, mono }: { label: string; value: string; copy?: boolean; mono?: boolean }) {
  const [copied, setCopied] = useState(false);
  const doCopy = async (e: React.MouseEvent) => {
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable: the value is still selectable */
    }
  };
  return (
    // Long numbers go on their own line so they are never cut off on a phone.
    <div className={cn("flex gap-x-3 gap-y-1", mono ? "flex-col" : "items-center justify-between")}>
      <dt className="whitespace-nowrap text-ink-mute">{label}</dt>
      <dd className={cn("flex min-w-0 items-center gap-2", mono && "justify-between")}>
        <span className={cn("font-semibold text-ink", mono ? "break-all text-base tabular-nums tracking-wide" : "truncate")}>{value}</span>
        {copy && (
          <button type="button" onClick={doCopy} className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-ink/15 text-ink-soft hover:border-stamp hover:text-stamp" aria-label={copied ? `${label} copied` : `Copy ${label}`}>
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          </button>
        )}
      </dd>
    </div>
  );
}
