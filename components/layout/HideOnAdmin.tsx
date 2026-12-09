"use client";

import { usePathname } from "next/navigation";

/** The shop's header, footer, cart and WhatsApp button stay off the owner's editor at /admin. */
export default function HideOnAdmin({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return pathname?.startsWith("/admin") ? null : <>{children}</>;
}
