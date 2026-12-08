/**
 * Written content for the site's information pages, category pages and gift guides.
 *
 * Every fact here comes from the shop's own terms, delivery notes and product listings
 * (lib/site.ts and WooCommerce). Nothing about a product is invented: guides name products
 * by slug and the page shows their real name, photo and price from the live catalogue.
 * Where the shop has not stated a policy (cancellations, delivery abroad), the text sends
 * the customer to WhatsApp instead of making one up.
 */
import { DELIVERY_FEE, site } from "@/lib/site";

/* ---------------------------------------------------------------- FAQ */

export type Faq = { q: string; a: string };
export type FaqGroup = { title: string; items: Faq[] };

export const faqGroups: FaqGroup[] = [
  {
    title: "Ordering & personalisation",
    items: [
      {
        q: "How do I order a personalised gift?",
        a: "Open the piece you like, fill in the personalisation fields on its page — names, dates, captions or messages — and add it to your cart. At checkout, give your delivery details and place the order. You can also order any piece directly on WhatsApp.",
      },
      {
        q: "Can I write in Urdu as well as English?",
        a: "Yes. Most pieces can carry text in English or Urdu. Type it exactly as you want it to appear.",
      },
      {
        q: "How do I send the photos for my order?",
        a: `After you place your order, send the photos to us on WhatsApp (${site.whatsappDisplay}). High-quality images are needed for image-based orders — the clearer the photo, the better the print.`,
      },
      {
        q: "Who checks the spelling of my text?",
        a: "Please spell-check your text before you order. We copy it as you give it, and we are not responsible for grammar or spelling mistakes in copied and pasted text.",
      },
      {
        q: "Will you confirm my order before you start?",
        a: "Yes. We send a confirmation by text or email for every order, and check the details with you before we begin making it.",
      },
      {
        q: "Will my gift look exactly like the photo?",
        a: "Every piece is handmade, one at a time, so it may vary slightly from the pictures. Some details can also change depending on the materials available.",
      },
      {
        q: "Can I add a note or special instructions?",
        a: "Yes — add them in the notes at checkout, or send them to us on WhatsApp. Detailed notes about add-ons, captions or anything special help us get it right.",
      },
    ],
  },
  {
    title: "Delivery",
    items: [
      { q: "How long does delivery take?", a: "Orders arrive in 4–5 working days. Every piece is made to order, so that time includes making it by hand." },
      { q: "How much is delivery?", a: `Delivery is a flat Rs. ${DELIVERY_FEE} on every order, whatever you buy.` },
      {
        q: "Can you send the gift straight to the person it’s for?",
        a: "Yes. At checkout, choose to send it directly to the recipient and give their name, phone number and address. Many pieces also have a “send directly to recipients” option on their page.",
      },
      { q: "Do you deliver outside Pakistan?", a: "Please ask us on WhatsApp before ordering, and we will let you know what is possible." },
    ],
  },
  {
    title: "Payment",
    items: [
      {
        q: "How can I pay?",
        a: "By bank transfer (HabibMetro Bank) or by Easypaisa / JazzCash. The account details appear on screen as soon as you place your order.",
      },
      {
        q: "What happens after I pay?",
        a: "Send us your payment screenshot on WhatsApp, with your order number. We check that the payment has arrived and then start making your order.",
      },
    ],
  },
  {
    title: "Changes & problems",
    items: [
      {
        q: "Can I change or cancel my order?",
        a: "Message us on WhatsApp as soon as you can, with your order number, and we will tell you what can be done. Because each piece is made to order, please do this before we start work on it.",
      },
      {
        q: "When can an order not be fulfilled?",
        a: "We cannot fulfil an order if the product is out of stock, if the payment cannot be cleared, or if a pricing or description error is found. Once an order has been dispatched, the contract between Shahpara and you is complete.",
      },
      { q: "How do I get in touch?", a: `WhatsApp ${site.whatsappDisplay} is fastest. You can also email ${site.email} or message us on Instagram ${site.instagram.handle}.` },
    ],
  },
];

/* ---------------------------------------------------------------- Delivery & payment */

export const deliverySteps = [
  { title: "Place your order", body: "Personalise your piece on its page, add it to your cart and check out — or order on WhatsApp." },
  { title: "Pay", body: "Pay by bank transfer (HabibMetro Bank) or Easypaisa / JazzCash. The account details are shown as soon as your order is placed." },
  { title: "Send your screenshot and photos", body: `Send the payment screenshot — and any photos your piece needs — to us on WhatsApp at ${site.whatsappDisplay}.` },
  { title: "We confirm, then make it", body: "We confirm every order by text or email and check the details with you before we begin." },
  { title: "It arrives in 4–5 working days", body: `Packed with care and delivered for a flat Rs. ${DELIVERY_FEE} — to you, or straight to the person it’s for.` },
];

/* ---------------------------------------------------------------- Collection & occasion pages */

/** A longer "about" text shown under each collection's or occasion's products, keyed by slug. */
export const collectionAbout: Record<string, string[]> = {
  "cards-and-letters": [
    "Before messages were typed, they were written. Our cards, letters and memory books bring that back: folding cards with your photos inside, postcards, gift tags, photo albums and jars of tiny notes — each one written for a single person, in English or Urdu.",
    "Choose a piece, add your words and pictures on its page, and we make it by hand in Lahore. It arrives in 4–5 working days, and can be sent straight to the person it’s for.",
  ],
  handmade: [
    "Everything in this collection begins with our hands: paper bouquets, quilling, frames, candles, trays and jars, made one at a time in our Lahore studio.",
    "Because each piece is handmade, small variations make it one of one. Most can be personalised with a name, a date or a message.",
  ],
  "home-decor": [
    "Pieces that make a wall or a table feel like home: calligraphy mirrors, neon signs, name boards and photo boards, personalised with your names and words.",
    "They make lasting gifts for a new home, a wedding or an anniversary — made to order and ready in 4–5 working days.",
  ],
  "personalised-gifts": [
    "Bottles, pens, perfumes, cups, pendants and keepsakes that carry a name, a date or a few words — in English or Urdu. A personalised gift tells someone it was chosen for them alone.",
    "Add your text on the product page, and we confirm every detail with you before we start making it.",
  ],
  "wedding-and-nikkah": [
    "For the wedding table and the years after it: calligraphed Nikkah cards and papers, a Nikkah pen for the signing, mirrors for the rukhsati, trays for the mithai, and floral art, keepsakes and cards for every anniversary that follows.",
    "Each piece is personalised with the couple’s names and date and made by hand in Lahore. Order early for a wedding date — every piece is made to order.",
  ],
  eid: [
    "Eid gifts and Eidi, wrapped with intention: personalised Eidi envelopes, gift carriers and potlis, and complete gift boxes for her and for him.",
    "Many envelopes and cards carry the recipient’s name and your message. Order ahead of Chaand Raat — every piece is made to order and takes 4–5 working days.",
  ],
  ramadan: [
    "Gifts and keepsakes for the holy month: Ramzan calendars and calendar cards, tasbeeh, prayer mats, honey, hampers and worksheets for children.",
    "They make thoughtful gifts for family and friends, and many can carry a name or a dua.",
  ],
  wedding: [
    "Nikkah papers, pens, mirrors, trays and souvenirs for the most photographed table of the day, each personalised with the couple’s names.",
    "Plan ahead: every piece is made by hand to order, and we confirm all names, dates and spellings with you before we begin.",
  ],
  "mere-mahboob": [
    "For the one you love: personalised floral art, pendants, perfumes, wallets, cups and cards — for anniversaries, proposals and quiet ‘just because’ days.",
    "Add their name or your own words, and we can send it straight to them.",
  ],
  "mothers-day": [
    "For Ammi: pendants with your words, mugs, memory frames, fragrances, cards and complete Mother’s Day packages.",
    "Order early for Mother’s Day — every piece is handmade to order and arrives in 4–5 working days, to you or straight to her.",
  ],
  "for-him": [
    "Wallets, pens, bottles, cups, keychains and gift packages for Abbu, brothers and husbands — practical things, made personal with a name or a few words.",
    "A good choice for Father’s Day, Eid or a birthday, and it can be sent directly to him.",
  ],
  birthdays: [
    "Folding cards, memory frames, photo mosaics, cake trays and candles for the people worth celebrating — personalised with their name, your photos and your words.",
    "Order at least a week before the day: every piece is made to order and arrives in 4–5 working days.",
  ],
};

/* ---------------------------------------------------------------- Gift guides */

export type GuideSection = { heading: string; body: string; products: string[] };
export type Guide = {
  slug: string;
  title: string;
  description: string;
  intro: string[];
  sections: GuideSection[];
  /** Where the guide's reader goes next. */
  more: { href: string; label: string };
  /** Product whose photo represents the guide. */
  cover: string;
  published: string;
};

export const guides: Guide[] = [
  {
    slug: "nikkah-and-wedding-gift-ideas",
    title: "Nikkah & wedding gift ideas",
    description: "Personalised Nikkah and wedding gift ideas from Pakistan — calligraphy name boards, Nikkah pens, mirrors, trays and keepsakes, handmade in Lahore.",
    intro: [
      "A wedding gift is kept for years, so it is worth choosing one that carries the couple’s names. Here are the pieces our customers choose most for Nikkah ceremonies, rukhsati and the newlyweds’ first home.",
      "Every piece below is personalised and made by hand in Lahore. Order early: each one is made to order, and we confirm all names, dates and spellings with you before we start.",
    ],
    sections: [
      {
        heading: "For the Nikkah itself",
        body: "The signing is the heart of the day. A calligraphed Nikkah card or paper and an engraved Nikkah pen turn it into something the couple keeps.",
        products: ["cards", "customised-pen"],
      },
      {
        heading: "For the wedding table and rituals",
        body: "Mirrors for the rukhsati and personalised trays for the ring ceremony or doodh pilai — pieces that appear in every photograph of the day.",
        products: ["آئینہِ-نگار-aina-e-nigaar", "mirror-tray", "table-mirror-with-stand", "souvenirs"],
      },
      {
        heading: "For the couple’s new home",
        body: "A name board with their names, a dua and their wedding date, or a neon photo board of their favourite pictures, gives a new home its first keepsake.",
        products: ["name-board", "name-board-mini", "polaroid-neon-board", "harf-e-gul-personalised-floral-art🌸"],
      },
    ],
    more: { href: "/collections/wedding-and-nikkah", label: "See all wedding & Nikkah gifts" },
    cover: "name-board",
    published: "2026-12-08",
  },
  {
    slug: "eidi-and-eid-gift-ideas",
    title: "Eidi & Eid gift ideas",
    description: "Eidi and Eid gift ideas for everyone — personalised Eidi envelopes, gift carriers, potlis and Eid gift boxes for her and for him, handmade in Lahore.",
    intro: [
      "Eidi is one of the sweetest traditions of Eid. Wrapped well, the same note becomes a gift someone remembers. Here are our favourite ways to give Eidi and Eid presents, from a single envelope to a complete gift box.",
      "Order before Chaand Raat: everything is made to order and takes 4–5 working days.",
    ],
    sections: [
      {
        heading: "Personalised Eidi envelopes",
        body: "Envelopes with the child’s name and a message from you — simple, affordable and easy to give to the whole family.",
        products: ["nazrana-e-eid-envelope", "ap-ki-eidi-personalized-one", "rangeen-envelope", "hand-made-eidi-envelope"],
      },
      {
        heading: "Eidi with a little extra",
        body: "Add chocolate, a card or a jar: small touches that make Eidi feel like a present.",
        products: ["eidi-with-chocolate-card", "eidi-in-jar", "eidi-card", "cone-mehndi"],
      },
      {
        heading: "Eid gift boxes for her",
        body: "Complete Eid boxes with perfume, jewellery, mehndi, bangles and a card — ready to give.",
        products: ["husan-e-eid", "noor-e-eid", "package-4", "eid-package-ii"],
      },
      {
        heading: "Eid gifts for him",
        body: "A gift box made for him, or a personalised wallet, pen or bottle.",
        products: ["package-for-all", "keepsake-wallet", "personalized-pens", "thermal-bottle"],
      },
    ],
    more: { href: "/occasions/eid", label: "See all Eid gifts" },
    cover: "husan-e-eid",
    published: "2026-12-08",
  },
  {
    slug: "mothers-day-gift-ideas",
    title: "Personalised Mother’s Day gift ideas",
    description: "Personalised Mother’s Day gift ideas from Pakistan — pendants with your words, mugs, memory frames, fragrances, cards and gift packages for Ammi.",
    intro: [
      "Mother’s Day is the day to say what usually goes unsaid. A personalised gift — with her name, your words or a photo of you together — says it for you.",
      "Everything below is made to order in Lahore and can be sent straight to her. Order a week ahead: delivery takes 4–5 working days.",
    ],
    sections: [
      {
        heading: "Something she can wear",
        body: "A pendant with a tag line of your own words, or a lipstick gift with a note.",
        products: ["title-pendant", "lipstick"],
      },
      {
        heading: "Something for every day",
        body: "A mug or cup she reaches for every morning, carrying her name or a message from you.",
        products: ["mama-mug", "signature-glass-cups", "ceramic-cups"],
      },
      {
        heading: "Something to keep",
        body: "A memory frame with your favourite photo, or a fragrance gift chosen for her.",
        products: ["memory-frame", "piyari-maa-ki-khushbu", "best-mom-card"],
      },
      {
        heading: "Complete packages",
        body: "Gift packages put together and wrapped for you — nothing left to add.",
        products: ["package-3", "package-2", "package-1"],
      },
    ],
    more: { href: "/occasions/mothers-day", label: "See all Mother’s Day gifts" },
    cover: "memory-frame",
    published: "2026-12-08",
  },
];

export const getGuide = (slug: string) => guides.find((g) => g.slug === slug);
