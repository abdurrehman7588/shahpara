/**
 * Readable names and short introductions for the WooCommerce categories, keyed by slug.
 * WooCommerce's own names are shorthand ("eid 24", "b&w"); these are what visitors and search
 * engines see. A category not listed here keeps its WooCommerce name and has no introduction.
 * Kept apart from lib/content.ts because client components use the names (via lib/catalog.ts).
 */
export const categoryContent: Record<string, { name?: string; intro: string }> = {
  album: { name: "Photo albums", intro: "Handmade photo albums in 5, 8 and 12 pages, filled with your own pictures and words — a small book of memories for someone you love." },
  bw: { name: "Black & white cards", intro: "Folding, tag and arch cards from our black-and-white series: simple, graphic and personalised with your own message." },
  bouquets: { name: "Bouquets", intro: "Paper bouquets, mini flower bouquets and chocolate bouquets — flowers that never wilt, made by hand and finished with a token of love." },
  card: { name: "Cards", intro: "Handmade cards for Nikkah, Eid, birthdays and everyday moments — each written for a single person, in English or Urdu." },
  eid: { name: "Ramzan & Islamic gifts", intro: "Tasbeeh, prayer mats, Ramzan calendars, honey and hampers — thoughtful gifts for the holy month and for the people you pray for." },
  "eid-24": { name: "Eid gifts & Eidi", intro: "Eidi envelopes, gift carriers, potlis and complete Eid gift boxes — so the money, the sweets and the words all arrive together." },
  "eidi-bhi-ho-sath": { name: "Eidi envelopes", intro: "Personalised and handmade Eidi envelopes, picture envelopes and Eidi jars — giving Eidi, the beautiful way." },
  "fathers-day": { name: "Father’s Day gifts", intro: "Wallets, pens, bottles, cups and keychains, made personal with a name or a few words — practical gifts for Abbu." },
  "folding-cards": { name: "Folding cards", intro: "Folding cards with your pictures and messages inside — the WrapFold, floral, arch and simple folding cards, each made by hand." },
  "for-birthdays": { name: "Birthday gifts", intro: "Cards, memory frames and keychains for birthdays — personalised so the person you’re celebrating knows it was made for them." },
  "for-celebrations": { name: "Gifts for celebrations", intro: "Floral art, neon boards, photo mosaics, cake trays and candles for anniversaries, milestones and every day worth marking." },
  "for-him": { name: "Gifts for him", intro: "Wallets, pens, bottles, cups and gift packages for husbands, brothers and fathers — practical things, made personal." },
  frames: { name: "Frames", intro: "Memory frames and personalised floral art that keep a photo, a name and a wish on the wall." },
  gifting: { name: "Personalised gifts", intro: "Pendants, perfumes, wallets, bottles and keepsakes carrying a name, a date or a few words — gifts that are unmistakably theirs." },
  invitation: { name: "Invitation cards", intro: "Invitation card layouts you can personalise for your event, made to order in Lahore." },
  "jazbat-ka-izhaar": { name: "Eid cards — Jazbat ka Izhaar", intro: "Eid cards and postcards for saying what you feel — folding, WrapFold and post cards written in your words." },
  lights: { name: "Neon lights", intro: "Custom neon lights that put a name or a word in light — for a bedroom, a shop or an event." },
  "mini-jar": { name: "Mini jars", intro: "A small glass jar closed with a cork, holding a mini photo and a short letter in Urdu or English." },
  "mothers-day": { name: "Mother’s Day gifts", intro: "Pendants, mugs, frames, fragrances, cards and complete packages for Ammi — gifts that say what a card alone cannot." },
  "naqsh-e-khass": { name: "Name boards & keepsakes — Naqsh-e-Khass", intro: "Name boards, neon photo boards, perfumes and bottles carrying a name — keepsakes made to be kept." },
  "nikkah-cards": { name: "Nikkah cards", intro: "Calligraphed Nikkah cards and papers with the couple’s names and date — written by hand for the day two families meet." },
  packages: { name: "Gift packages", intro: "Complete gift packages, put together and wrapped for you — ready to give, with nothing left to add." },
  polaroid: { name: "Polaroid frames", intro: "Polaroid-style frames for your favourite photographs, made by hand." },
  "polaroid-frame": { name: "Polaroid frames", intro: "Polaroid-style frames for your favourite photographs, made by hand." },
  postcard: { name: "Postcards", intro: "Customised postcards for Eid, birthdays and any day — reviving the old tradition of sending letters and postcards." },
  ramzan: { name: "Ramzan gifts", intro: "Ramzan calendars, tasbeeh, prayer mats, hampers and worksheets for the holy month — for your home and for the people you love." },
  "samety-us-andaaz-me": { name: "Eid gift boxes — Samety us Andaaz Mein", intro: "Eid gift boxes and carriers for her and for him — perfume, jewellery, mehndi, bangles and more, wrapped with intention." },
  tags: { name: "Gift tags", intro: "Packs of handmade gift tags and tag cards to finish any present with a name and a few words." },
  "tohfay-ki-rasam": { name: "Personalised gifts — Tohfay ki Rasam", intro: "Name boards, perfumes, pendants, bottles, cups and keepsakes — the ritual of gifting, made personal." },
  wedding: { name: "Wedding gifts", intro: "Mirrors, trays, name boards, Nikkah pens and souvenirs for the wedding table — and floral art for the couple." },
  "wrapping-for-eidi": { name: "Eidi wrapping & gift carriers", intro: "Gift carriers, bags, potlis and boxes to wrap your Eidi beautifully." },
  "میرے-محبوب": { name: "Mere Mahboob — میرے محبوب", intro: "For the one you love: floral art, pendants, perfumes, wallets, cups and cards for anniversaries and quiet ‘just because’ days." },
};
