import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/shop/PageHeader";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Privacy policy",
  description: "How Shahpara uses the details you give when you order: to make and deliver your gift, confirm your order and take payment. What we keep, what we share, and how to ask us to delete it.",
  path: "/privacy-policy",
});

/**
 * Written from what this site actually does (checkout → WooCommerce order + WhatsApp, cart in the
 * browser, Google Analytics without customer details). Keep it in step if any of that changes.
 */
const UPDATED = "8 December 2026";

export default function PrivacyPage() {
  return (
    <article className="container-site max-w-3xl pb-28 pt-8 sm:pt-12">
      <Breadcrumbs crumbs={[{ label: "Privacy policy" }]} />
      <h1 className="mt-10 text-display-lg">Privacy policy</h1>
      <p className="mt-4 text-sm text-ink-mute">Last updated {UPDATED}</p>

      <div className="mt-10 space-y-10 leading-relaxed text-ink-soft [&_h2]:mb-3 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:text-ink [&_li]:mt-2 [&_ul]:list-disc [&_ul]:pl-5">
        <p>
          Shahpara makes handmade, personalised gifts in {site.city}. This page explains what information we collect when you use this website or place an order, why we need it, and what we do with it.
        </p>

        <section>
          <h2>What we collect when you order</h2>
          <ul>
            <li>Your name, phone number (WhatsApp), delivery address and city, and your email address if you choose to give it.</li>
            <li>If you send a gift directly to someone, their name, address and, optionally, phone number.</li>
            <li>What you order, and the names, dates, messages and photos you give us to personalise it.</li>
            <li>The payment method you used and the transaction reference, if you send it to us.</li>
          </ul>
        </section>

        <section>
          <h2>Why we use it</h2>
          <ul>
            <li>To make your gift exactly as you asked, and to deliver it.</li>
            <li>To confirm your order and check its details with you by text, WhatsApp or email.</li>
            <li>To check that your payment has arrived.</li>
            <li>To answer your questions.</li>
          </ul>
          <p className="mt-3">We do not sell your information, and we do not use it to send you marketing unless you ask us to.</p>
        </section>

        <section>
          <h2>Where it is kept</h2>
          <p>
            When you place an order, it is saved in our online store system so that we can process it, and you send it to us on WhatsApp. Your cart, saved pieces and unfinished checkout details are kept only in your own browser until you order; you can clear them at any time by clearing your browser’s site data.
          </p>
        </section>

        <section>
          <h2>Who we share it with</h2>
          <ul>
            <li>The courier who delivers your order receives the name, phone number and address needed to deliver it.</li>
            <li>The companies that host our website and store, and WhatsApp, which you use to send us your order and photos.</li>
          </ul>
        </section>

        <section>
          <h2>Analytics</h2>
          <p>
            We use Google Analytics to understand how visitors use this website — for example which pages are viewed and which products are added to the cart — so that we can improve it. Google Analytics uses cookies. We do not send your name, phone number, email, address or personalisation details to Google. You can opt out with Google’s{" "}
            <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="link-underline font-semibold text-ink">
              Analytics opt-out browser add-on
            </a>
            .
          </p>
        </section>

        <section>
          <h2>Your choices</h2>
          <p>
            You can ask us what information we hold about you, ask us to correct it, or ask us to delete it once your order is complete. Contact us on WhatsApp at {site.whatsappDisplay} or by email at{" "}
            <a href={`mailto:${site.email}`} className="link-underline font-semibold text-ink">
              {site.email}
            </a>
            .
          </p>
        </section>

        <section>
          <h2>Changes</h2>
          <p>
            If we change how we use your information, we will update this page and the date at the top. See also our <Link href="/about-us#terms" className="link-underline font-semibold text-ink">terms</Link> and{" "}
            <Link href="/delivery" className="link-underline font-semibold text-ink">delivery & payment</Link> details.
          </p>
        </section>
      </div>
    </article>
  );
}
