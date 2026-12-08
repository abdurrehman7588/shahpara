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
  {
    slug: "fathers-day-and-gifts-for-him",
    title: "Father’s Day & gifts for him",
    description: "Personalised gifts for Abbu, brothers and husbands — wallets, engraved pens, thermal bottles, cups and gift packages, handmade in Lahore.",
    intro: [
      "Men are famously hard to buy for, and they rarely keep what they don’t use. The answer is something practical — a wallet, a pen, a bottle — made personal with a name or a few words of yours.",
      "Everything below is made to order in our Lahore studio and arrives in 4–5 working days. Order a week before Father’s Day, a birthday or Eid, and we can send it straight to him."
    ],
    sections: [
      {
        heading: "Something he carries every day",
        body: "A wallet packed in a box with your message, a leather wallet with a blessing card inside, or a key chain with his name.",
        products: [
          "keepsake-wallet",
          "leather-wallets",
          "key-chain"
        ]
      },
      {
        heading: "Something for his desk and his day",
        body: "A pen engraved with his name, a black thermal bottle whose cap shows the temperature, or a cup with your own text on it.",
        products: [
          "personalized-pens",
          "thermal-bottle",
          "signature-glass-cups",
          "ceramic-cups"
        ]
      },
      {
        heading: "Words and memories",
        body: "A folding card with a photo inside, a picture postcard, or a memory frame with your favourite picture of you together.",
        products: [
          "eid-mubarak-folding-card",
          "mothers-day-post-card",
          "memory-frame"
        ]
      },
      {
        heading: "Complete packages",
        body: "The Father’s Day package brings a memory frame, a floral card, a ‘Piyare Abu’ mug, a perfume and a wallet together — and you can add or remove items. For Eid, the Eid-e-Rafiq box is made for him.",
        products: [
          "fathers-day-package",
          "package-for-all"
        ]
      }
    ],
    more: {
      href: "/occasions/for-him",
      label: "See all gifts for him"
    },
    cover: "fathers-day-package",
    published: "2026-12-08"
  },
  {
    slug: "ramadan-gift-ideas",
    title: "Ramadan gift ideas",
    description: "Ramadan gift ideas for family and children — calendars with sehri and iftar timings, tasbeeh, prayer mats, honey, hampers and personalised worksheets.",
    intro: [
      "Ramadan gifts are less about the giving and more about the month itself: something that helps with the fasts, the prayers and the Quran, or that makes the children look forward to it.",
      "Many of these pieces can carry a name. Order before the month begins — everything is made to order in Lahore and takes 4–5 working days."
    ],
    sections: [
      {
        heading: "For prayer and remembrance",
        body: "A lightweight prayer mat that folds for travel, a digital tasbeeh in a ‘Ramzan Mubarak’ card, the Barakah Duo of tasbeeh and personalised bookmark, or customised bookmarks to plan your Quran reading.",
        products: [
          "prayer-matt-only",
          "digital-tasbeeh-with-card",
          "barakah-duo-tasbeeh-bookmark",
          "فواصل-مصحف"
        ]
      },
      {
        heading: "For the sehri and iftar table",
        body: "Calendar cards with each day’s sehri and iftar timings and the dua of each Ashra, a table calendar in English or Urdu, a honey bottle with its spoon, and a ‘Ramzan Mubarak’ scented candle.",
        products: [
          "ramzan-calendar-cards",
          "ramazan-calendar",
          "honey-bottle",
          "scented-candle"
        ]
      },
      {
        heading: "For children",
        body: "Worksheets and mini tags with the child’s name — and on the worksheets, their picture — to teach them about Ramadan and make them excited for it. The worksheets are made for ages 3–6.",
        products: [
          "ramzan-worksheets",
          "ramzan-tags"
        ]
      },
      {
        heading: "Hampers and greetings",
        body: "Ready-made Ramadan hampers with a bookmark, tasbeeh, honey, a guide booklet and more, or a Ramadan Mubarak card with your loved one’s name.",
        products: [
          "package-5",
          "ramzan-gift-basket",
          "yadgar-e-haram",
          "ramazan-greeting-card"
        ]
      }
    ],
    more: {
      href: "/occasions/ramadan",
      label: "See all Ramadan gifts"
    },
    cover: "package-5",
    published: "2026-12-08"
  },
  {
    slug: "personalised-birthday-and-anniversary-gifts",
    title: "Personalised birthday & anniversary gifts",
    description: "Personalised birthday and anniversary gift ideas — photo mosaics, memory frames, cake trays, Polaroid boards, initials floral art and bouquets.",
    intro: [
      "Birthdays and anniversaries are about one person, or two — so the best gifts are the ones that could only be theirs: their photos, their names, the dates that matter.",
      "Every piece below is personalised and made by hand in Lahore. Order at least a week before the day: delivery takes 4–5 working days, and we can send it straight to them."
    ],
    sections: [
      {
        heading: "Built from your photos",
        body: "A photo mosaic of 40–50 pictures, a memory frame with several photos and your text, or an acrylic board with a neon title and a collage of Polaroids.",
        products: [
          "candle-2",
          "memory-frames",
          "polaroid-neon-board",
          "polaroid-frame"
        ]
      },
      {
        heading: "For the celebration itself",
        body: "A card cake tray with your memories and wishes on it, a handmade scented candle with a caption note, and a bouquet with chocolates, Polaroids and a text card.",
        products: [
          "cake-tray",
          "candle",
          "bouquets-with-token-of-love-2",
          "paper-bouquet"
        ]
      },
      {
        heading: "For an anniversary",
        body: "Floral art with your two initials in a wooden frame, a pendant with a tag of your own words, or a perfume with a name on the bottle.",
        products: [
          "harf-e-gul-personalised-floral-art🌸",
          "title-pendant",
          "personalized-perfume"
        ]
      },
      {
        heading: "A card to go with it",
        body: "A Salgirah Mubarak postcard, a folding card with flowers, or a wrapfold card that opens to reveal your photos and messages.",
        products: [
          "salgirah-mubarik",
          "folding-card-2",
          "wrapfold-card"
        ]
      }
    ],
    more: {
      href: "/occasions/birthdays",
      label: "See all birthday gifts"
    },
    cover: "harf-e-gul-personalised-floral-art🌸",
    published: "2026-12-08"
  },
  {
    slug: "eidi-envelopes-and-gift-wrapping",
    title: "Eidi envelopes & gift wrapping",
    description: "Ways to wrap Eidi and Eid gifts — personalised envelopes, named gift bags and carriers, Eidi boxes and a handmade potli, made in Lahore.",
    intro: [
      "The same Eidi feels different in a plain envelope and in one with the child’s name on it. Here is everything we make for wrapping Eidi and Eid gifts, from a single envelope to a box you fill yourself.",
      "Most of it can be personalised with a name or a title. Order before Chaand Raat — everything is made to order and takes 4–5 working days."
    ],
    sections: [
      {
        heading: "Envelopes with a name",
        body: "Envelopes that carry the recipient’s name, a photo, or both the giver’s and receiver’s names — and colourful packs of three for the children.",
        products: [
          "ap-ki-eidi-personalized-one",
          "picture-envelop",
          "hand-made-eidi-envelope",
          "rangeen-envelope-2",
          "rangeen-envelope"
        ]
      },
      {
        heading: "Bags and carriers",
        body: "A brown paper bag or an orange gift bag with a title like “Fatima Ki Eidi”, light pink carriers in a pack of three, or an acrylic bag.",
        products: [
          "eid-mubarak-gift-box",
          "eidi-in-orange-gift-carrier",
          "eidi-in-pink-gift-carrier",
          "acrylic-bag"
        ]
      },
      {
        heading: "Boxes to fill yourself",
        body: "A triangle cardboard box with an Eid wish written on it, or a clear acrylic Eid box. These are sold as the box only — add your own jewellery, mehndi, bangles or sweets.",
        products: [
          "triangle-of-joy",
          "eid-aura-box"
        ]
      },
      {
        heading: "Wrapped and filled for you",
        body: "The handmade Chamkeeli potli comes with bangles, mehndi, an Eid card, earrings and chocolate inside; a Meethi potli holds chocolate.",
        products: [
          "chamkeeli-eidi-2",
          "cone-mehndi"
        ]
      }
    ],
    more: {
      href: "/occasions/eid",
      label: "See all Eid gifts"
    },
    cover: "chamkeeli-eidi-2",
    published: "2026-12-08"
  },
  {
    slug: "handmade-cards-and-postcards",
    title: "Handmade cards, postcards & memory books",
    description: "Handmade personalised cards from Lahore — folding cards, wrapfold and arch cards, vintage postcards, photo albums, Polaroid tags, jute letters and message jars.",
    intro: [
      "Before messages were typed, they were written — and kept. Our cards, postcards and memory books are made by hand for one person each, with your photos and your words in English or Urdu.",
      "Choose a piece, add your text on its page and send us the photos on WhatsApp. It arrives in 4–5 working days, and can go straight to the person it’s for."
    ],
    sections: [
      {
        heading: "Folding cards",
        body: "Folding cards with your title, pictures and text — some with a touch of flowers, some tied with rope, and some with room for up to 10 pictures.",
        products: [
          "floral-handmade-card",
          "floral-card",
          "simple-folding-card",
          "folding-card-2"
        ]
      },
      {
        heading: "Cards with a twist",
        body: "A wrapfold card that opens to reveal your photos and messages, an arch card, and a tag card with up to 3 pictures.",
        products: [
          "wrapfold-card",
          "folding-card",
          "tag-card"
        ]
      },
      {
        heading: "Postcards and letters",
        body: "Double-sided vintage postcards with your pictures on the front and your words on the back, a letter wrapped in jute, and a mini cork jar holding a photo and a short letter.",
        products: [
          "customised",
          "mothers-day-post-card",
          "jute-letter",
          "small-jars"
        ]
      },
      {
        heading: "Memory books and tags",
        body: "Photo albums of 5, 8 or 12 pages with a caption for every picture, and sets of Polaroid-style mini tags.",
        products: [
          "5-page-album-2",
          "8-page-album",
          "12-page-album",
          "10-tags"
        ]
      }
    ],
    more: {
      href: "/collections/cards-and-letters",
      label: "See all cards & letters"
    },
    cover: "floral-handmade-card",
    published: "2026-12-08"
  },
  {
    slug: "urdu-calligraphy-gifts",
    title: "Urdu calligraphy & name gifts",
    description: "Personalised Urdu calligraphy gifts — wedding name boards, calligraphy mirrors, mirror trays, Urdu neon signs and bottles and perfumes with names in Urdu.",
    intro: [
      "A name written in Urdu calligraphy carries something a printed name doesn’t. These are the pieces we make with names, duas and dates in Urdu — for weddings, new homes and the people closest to you.",
      "Each one is made by hand in our Lahore studio, and we confirm every name and spelling with you before we begin. Delivery takes 4–5 working days."
    ],
    sections: [
      {
        heading: "Name boards",
        body: "Acrylic name boards in Urdu calligraphy with the couple’s names and wedding date — the larger one adds a dua, the mini one an initials logo.",
        products: [
          "name-board",
          "name-board-mini"
        ]
      },
      {
        heading: "Calligraphy mirrors and trays",
        body: "Aina-e-Nigaar, a mirror with names in calligraphy (delivered in Lahore only), a table mirror on a stand with initials or names, and a mirror tray with your names for the ring ceremony or doodh pilai.",
        products: [
          "آئینہِ-نگار-aina-e-nigaar",
          "table-mirror-with-stand",
          "mirror-tray"
        ]
      },
      {
        heading: "Light and lettering",
        body: "A neon light on acrylic with your design in Urdu or English, and the engraved Nikkah pen in a personalised holder.",
        products: [
          "neon-light",
          "customised-pen"
        ]
      },
      {
        heading: "Everyday things with an Urdu name",
        body: "A perfume bottle or a thermal bottle with a name in English or Urdu.",
        products: [
          "personalized-perfume",
          "thermal-bottle"
        ]
      }
    ],
    more: {
      href: "/collections/home-decor",
      label: "See all home decor"
    },
    cover: "name-board",
    published: "2026-12-08"
  },
];

export const getGuide = (slug: string) => guides.find((g) => g.slug === slug);

/** Gift guides linked from the foot of each collection and occasion page, keyed by its slug. */
export const guidesFor: Record<string, string[]> = {
  "cards-and-letters": ["handmade-cards-and-postcards"],
  handmade: ["handmade-cards-and-postcards", "personalised-birthday-and-anniversary-gifts"],
  "home-decor": ["urdu-calligraphy-gifts"],
  "personalised-gifts": ["personalised-birthday-and-anniversary-gifts", "urdu-calligraphy-gifts"],
  "wedding-and-nikkah": ["nikkah-and-wedding-gift-ideas", "urdu-calligraphy-gifts"],
  eid: ["eidi-and-eid-gift-ideas", "eidi-envelopes-and-gift-wrapping"],
  ramadan: ["ramadan-gift-ideas"],
  wedding: ["nikkah-and-wedding-gift-ideas", "urdu-calligraphy-gifts"],
  "mere-mahboob": ["personalised-birthday-and-anniversary-gifts"],
  "mothers-day": ["mothers-day-gift-ideas"],
  "for-him": ["fathers-day-and-gifts-for-him"],
  birthdays: ["personalised-birthday-and-anniversary-gifts"],
};
