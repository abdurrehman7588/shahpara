/**
 * Customer reviews: screenshots of messages Shahpara received and shared in its Instagram story
 * highlights. Customer names and usernames are blurred. The text is a short excerpt of each
 * message, used as the image description for screen readers and search engines.
 * Images live in public/reviews/. Order = the order they appear on the site.
 */
export type Review = { id: number; text: string };

export const reviews: Review[] = [
  { id: 879, text: "Sorry I am late in posting this, but everyone loved the customised envelopes. You truly made our Eid special — you are the best." },
  { id: 1134, text: "I sincerely appreciate these wonderful gestures of your love and care. Grateful that you brightened my day." },
  { id: 1132, text: "Thank you for sending these my way. I absolutely loved everything — the details and the engraved pen." },
  { id: 1169, text: "It was perfect, I loved every detail. Truly appreciate the effort you put in — she loved it!" },
  { id: 795, text: "Loved the quality and aesthetics, perfect packaging too. Thank you for delivering it on time." },
  { id: 789, text: "My mama loved the post card and she cried watching it. It was so beautiful." },
  { id: 325, text: "I received my parcel today and I'm really happy with it. Thank you for your effort and dedication." },
  { id: 330, text: "She absolutely loved the Eidi gift — the customised cards and hand bag. Highly recommended." },
  { id: 1170, text: "Received the parcel, so happy with the quality and the overall product. Thanks for the urgent delivery too." },
  { id: 896, text: "I wanted to express my sincere gratitude for the beautiful handmade card and mini flowers for our anniversary." },
  { id: 884, text: "I ordered customised Eidi packages for my colleagues. The quality was perfect and everything was packed beautifully." },
  { id: 1110, text: "Thank you so much @shahpara01 for making this gorgeous neon for my girl." },
  { id: 1133, text: "I actually forgot about it and it came today. Made my day." },
  { id: 1168, text: "That was the best surprise ever!" },
  { id: 1171, text: "This gift was the best gift. Thanks Shahpara for making our memories beautiful." },
  { id: 794, text: "My mama opened it and smelled it — so amazing. Loved it so much." },
  { id: 786, text: "She received your parcel today and totally loved the fragrance. Thank you for making our mother smile." },
  { id: 787, text: "I received the parcel. Love it, and love the service too. JazakAllah Khair." },
  { id: 788, text: "So so beautiful, can't wait to see her reaction. Thank you a lot." },
  { id: 790, text: "Lovely card." },
  { id: 792, text: "You made Mother's Day special. It was really superb, awesome, fabulous." },
  { id: 793, text: "So lovely, so so beautiful. Can't wait to see her reaction." },
  { id: 894, text: "Fatima just got the parcel and the quality is right on point. Thank you so much." },
  { id: 895, text: "I received my parcel — a huge fan of your talent." },
  { id: 897, text: "Thank you so much, you have always delivered what was expected." },
  { id: 900, text: "Both of my orders were received. My mother-in-law liked it so much — a huge thank you." },
  { id: 901, text: "I've received my parcel, Alhamdulillah. A bundle of thanks." },
  { id: 902, text: "I've received my parcel. Thank you so much." },
  { id: 903, text: "Received, JazakAllah Khair." },
  { id: 904, text: "Everyone liked it. Thank you!" },
  { id: 905, text: "Thank you so much for your efforts." },
  { id: 906, text: "These are so cute. Thank you so much." },
  { id: 898, text: "A happy customer's message, with hearts." },
  { id: 899, text: "A happy customer's message." },
  { id: 893, text: "Several customers' thank-you messages." },
  { id: 1172, text: "Thank you so much for the amazing bouquet." },
  { id: 329, text: "Loved the Eidi present, it was so beautiful. Thank you for making it so special." },
  { id: 328, text: "Received the previous order. Too good quality. Appreciated." },
  { id: 327, text: "It was amazing, I just saw the basket. Thanks a lot for your efforts." },
  { id: 326, text: "I truly appreciate your hard work and dedication. Will definitely be back for more." },
  { id: 324, text: "This is exactly the same as I said. I really appreciate you keeping my privacy. May Allah bless your work." },
  { id: 323, text: "The Eid box was so good! Thanks, will shop again." },
  { id: 322, text: "Got it! It's beautiful." },
  { id: 94, text: "Thank you for such a beautiful Eidi. I love it!" },
  { id: 702, text: "Woke up to this. So blessed — thank you @shahpara01." },
  { id: 575, text: "Thank you so much for the wonderful gift." },
  { id: 132, text: "JazakAllah — a customer's thank-you for her bookmark." },
  { id: 70, text: "JazakAllah for the overwhelming response on these colouring books." },
];

export const reviewSrc = (id: number) => `/reviews/review-${String(id).padStart(4, "0")}.webp`;
