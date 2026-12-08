import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/shop/PageHeader";
import { Reveal } from "@/components/motion/Reveal";
import { StampStar } from "@/components/ui/Ornaments";
import { deliverySteps } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { DELIVERY_FEE, paymentAccounts, site } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Delivery & payment",
  description: `How Shahpara orders work: handmade to order and delivered in 4–5 working days for a flat Rs. ${DELIVERY_FEE}, anywhere we deliver. Pay by bank transfer, Easypaisa or JazzCash.`,
  path: "/delivery",
});

export default function DeliveryPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Delivery & payment" }]}
        label="How it works"
        title={["Made by hand,", <em key="d" className="italic text-stamp">delivered with care.</em>]}
        intro={`Every piece is made to order in ${site.city}. Here is what happens from the moment you order to the moment it arrives.`}
      />

      <section className="container-site pb-20" aria-labelledby="steps-h">
        <h2 id="steps-h" className="sr-only">
          Ordering steps
        </h2>
        <ol className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
          {deliverySteps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 0.05} className="border-t border-ink/15 pt-5">
              <span className="label tabular-nums text-turmeric-text">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 font-display text-xl leading-snug">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.body}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="border-t border-ink/10 bg-paper-deep/60 py-20 lg:py-28">
        <div className="container-site grid gap-14 lg:grid-cols-2">
          <div>
            <h2 className="text-display-sm">Delivery</h2>
            <dl className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
              <Row term="Delivery time" detail="4–5 working days from confirmation, including making your piece by hand." />
              <Row term="Delivery charge" detail={`A flat Rs. ${DELIVERY_FEE} on every order, whatever you buy.`} />
              <Row term="Send to someone else" detail="Choose “send directly to the recipient” at checkout and give their name, phone and address." />
              <Row term="Outside Pakistan" detail="Please ask us on WhatsApp before ordering." />
            </dl>
          </div>
          <div>
            <h2 className="text-display-sm">Payment</h2>
            <p className="mt-6 leading-relaxed text-ink-soft">
              We accept bank transfer and mobile wallets. The account details appear on screen as soon as you place your order; send us the payment screenshot on WhatsApp and we start making your piece once the payment has arrived.
            </p>
            <ul className="mt-6 space-y-3">
              {paymentAccounts.map((a) => (
                <li key={a.method} className="flex items-center gap-3">
                  <StampStar className="h-2.5 w-2.5 shrink-0 text-turmeric" />
                  <span>
                    <span className="font-semibold">{a.method}</span> <span className="text-ink-soft">— {a.provider}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="container-site py-20 lg:py-24">
        <h2 className="text-display-sm">Good to know</h2>
        <ul className="mt-8 grid gap-6 text-ink-soft sm:grid-cols-2">
          <li>High-quality photos are needed for image-based orders. Send them on WhatsApp after you order.</li>
          <li>Please spell-check your text: we copy it exactly as you give it.</li>
          <li>Handmade pieces can vary slightly from the pictures, and some details depend on the materials available.</li>
          <li>Once an order has been dispatched, the contract between Shahpara and you is complete.</li>
        </ul>
        <p className="mt-10 text-ink-soft">
          More questions? Read the <Link href="/faq" className="link-underline font-semibold text-ink">FAQ</Link>, our full{" "}
          <Link href="/about-us#terms" className="link-underline font-semibold text-ink">terms</Link>, or{" "}
          <Link href="/contact-us" className="link-underline font-semibold text-ink">contact us</Link>.
        </p>
      </section>
    </>
  );
}

function Row({ term, detail }: { term: string; detail: string }) {
  return (
    <div className="grid gap-1 py-4 sm:grid-cols-[11rem_1fr] sm:gap-6">
      <dt className="font-semibold">{term}</dt>
      <dd className="text-ink-soft">{detail}</dd>
    </div>
  );
}
