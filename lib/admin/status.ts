import type { ProductExtras } from "@/lib/extras";

export type ExtrasStatus = "done" | "partial" | "none";

/** "done" when every part the product page shows has text: subtitle, photo description, Good to know and questions. */
export function extrasStatus(x: ProductExtras | undefined): ExtrasStatus {
  if (!x || !Object.keys(x).length) return "none";
  const parts = [x.subtitle, x.alt, x.perfectFor, x.suits, x.personalise, x.qa?.length];
  return parts.every(Boolean) ? "done" : "partial";
}
