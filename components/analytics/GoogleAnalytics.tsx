"use client";

import Script from "next/script";
import { useEffect } from "react";
import { ensureAnalytics, GA_ID } from "@/lib/analytics";

/**
 * Loads Google Analytics when NEXT_PUBLIC_GA_ID is set (see lib/analytics.ts); renders nothing otherwise.
 * The script is fetched only once the page has finished loading and the browser is idle, so it
 * never competes with the page's own content for speed.
 */
export default function GoogleAnalytics() {
  useEffect(() => {
    ensureAnalytics();
  }, []);
  if (!GA_ID) return null;
  return <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="lazyOnload" />;
}
