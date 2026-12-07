/** The shop's WhatsApp number, as linked from every page of the live store. */
export const WHATSAPP_NUMBER = "923314544078";

/**
 * Where WordPress / WooCommerce lives — the owner's dashboard, the product data and every uploaded
 * photo. Today that is shahpara.pk itself; once this site takes over that domain, WordPress moves to
 * a subdomain and NEXT_PUBLIC_WP_ORIGIN is set to it (e.g. https://admin.shahpara.pk). It is a public
 * variable because the logo and hero photos below are WordPress uploads shown in the browser.
 */
export const WP_ORIGIN = (process.env.NEXT_PUBLIC_WP_ORIGIN ?? "https://shahpara.pk").replace(/\/+$/, "");
const upload = (path: string) => `${WP_ORIGIN}/wp-content/uploads/${path}`;

/** Everything here is taken from the live shahpara.pk about, contact and product pages. */
export const site = {
  name: "Shahpara",
  urduName: "شہ پارہ",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://shahpara.pk",
  tagline: "Create moments of happiness",
  urduTagline: "رکھنی ہے تحفہ کی رسم برقرار",
  description:
    "Handmade and personalised gifts from Lahore — calligraphy cards, Nikkah papers, name boards, keepsakes and Eidi, made one at a time for the people close to your heart.",
  email: "momentsbyshahpara@gmail.com",
  whatsapp: WHATSAPP_NUMBER,
  whatsappDisplay: `+${WHATSAPP_NUMBER.slice(0, 2)} ${WHATSAPP_NUMBER.slice(2, 5)} ${WHATSAPP_NUMBER.slice(5)}`,
  instagram: { handle: "@shahpara01", url: "https://instagram.com/shahpara01" },
  facebook: { handle: "shah.para01", url: "https://www.facebook.com/shah.para01" },
  city: "Lahore, Pakistan",
  logo: upload("2022/11/shahpara_logo-removebg-preview-1-300x300.png"),
  /** The flat-lay photographs used as the live homepage hero. */
  heroImages: [upload("2024/04/0aad8dce-e726-498c-bd3b-c1ee9fc7f813.jpeg"), upload("2023/03/WhatsApp-Image-2023-03-03-at-9.18.05-AM.jpeg")],
} as const;

/**
 * Search engines are blocked unless this is explicitly turned on, so a preview or
 * Vercel deployment never competes with the live shahpara.pk in Google.
 * Set NEXT_PUBLIC_ALLOW_INDEXING=true only when this site replaces the live one.
 */
export const allowIndexing = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";

/**
 * Where customers send payment, as provided by Shahpara. Shown on the payment step after an
 * order is placed. Change them here if the shop's accounts change.
 */
export type PaymentAccount = { method: string; provider: string; title: string; number: string; numberLabel: string };
export const paymentAccounts: PaymentAccount[] = [
  { method: "Bank transfer", provider: "HabibMetro Bank", title: "SHAHPARA", number: "6998229301714269518", numberLabel: "Account number" },
  { method: "Easypaisa / JazzCash", provider: "Easypaisa or JazzCash", title: "Fatima Rafiq", number: "03314544078", numberLabel: "Mobile account" },
];

/** Flat delivery charge added to every order (WooCommerce "Flat rate"). */
export const DELIVERY_FEE = 350;

export const deliveryNotes = [
  "Every order is confirmed with you by text or email before we begin.",
  "Orders arrive in 4–5 working days.",
  "Delivery is a flat Rs. 350 on every order.",
  "Pay by bank transfer (HabibMetro) or Easypaisa / JazzCash — the account details appear as soon as you place your order.",
];

export const terms = [
  "High-quality images are required for image-based orders.",
  "Text should be precise and spell-checked. We are not responsible for grammar or spelling mistakes in copied and pasted text.",
  "Share detailed notes about your order — add-ons, captions or any special instructions.",
  "We send a confirmation email or text for every order.",
  "You will receive your order within 4–5 working days.",
  "This is handmade craftwork, so pieces may vary slightly from the pictures. As every piece is made single-handedly, details may change depending on the availability of materials.",
  "Once your order has been dispatched, the contract between Shahpara and you is complete.",
  "We cannot fulfil an order if the product is out of stock, if payment cannot be cleared, or if a pricing or description error is found.",
];

export function whatsappLink(text?: string) {
  const base = `https://wa.me/${site.whatsapp}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function formatPrice(amount: number) {
  return `Rs. ${Math.round(amount).toLocaleString("en-PK")}`;
}
