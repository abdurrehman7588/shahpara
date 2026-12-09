import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { StoreProvider } from "@/components/providers/StoreProvider";
import SmoothScroll from "@/components/motion/SmoothScroll";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/cart/CartDrawer";
import Toaster from "@/components/layout/Toaster";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import GoogleAnalytics from "@/components/analytics/GoogleAnalytics";
import HideOnAdmin from "@/components/layout/HideOnAdmin";
import { getMenuData } from "@/lib/navigation";
import { getCatalog } from "@/lib/woo";
import { allowIndexing, site } from "@/lib/site";
import { shareImage } from "@/lib/seo";

// Fraunces is self-hosted so builds never depend on a font CDN. The optical-size + weight cut
// (opsz, wght) is about half the size of the full-axes file and keeps the display look.
const display = localFont({
  src: [
    { path: "../node_modules/@fontsource-variable/fraunces/files/fraunces-latin-opsz-normal.woff2", style: "normal", weight: "100 900" },
    { path: "../node_modules/@fontsource-variable/fraunces/files/fraunces-latin-opsz-italic.woff2", style: "italic", weight: "100 900" },
  ],
  variable: "--font-display",
  display: "swap",
  fallback: ["Georgia", "serif"],
});
const sans = localFont({
  src: "../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--font-sans",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});
// Urdu opens the homepage (Iqbal's couplet), so it is preloaded to appear as early as possible.
const urdu = localFont({
  src: "../node_modules/@fontsource-variable/noto-nastaliq-urdu/files/noto-nastaliq-urdu-arabic-wght-normal.woff2",
  weight: "400 700",
  variable: "--font-urdu",
  display: "swap",
  fallback: ["serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Shahpara — Handmade & personalised gifts from Lahore", template: "%s · Shahpara" },
  description: site.description,
  applicationName: "Shahpara",
  keywords: ["personalised gifts Pakistan", "Nikkah nama", "handmade cards Lahore", "Eidi envelopes", "Urdu calligraphy gifts", "name board", "Shahpara"],
  // Defaults for pages that set nothing of their own (cart, checkout, 404). Every indexable page
  // sets its own canonical link and link preview through pageMeta() in lib/seo.ts — a canonical
  // here would be inherited by the 404 page and tell Google that missing pages are the homepage.
  openGraph: {
    type: "website",
    siteName: "Shahpara",
    locale: "en_PK",
    title: "Shahpara — Handmade & personalised gifts",
    description: site.description,
    images: [{ url: shareImage(site.heroImages[0]), alt: "A flat-lay of Shahpara’s handmade cards, frames and gifts" }],
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/favicon.ico" },
  robots: allowIndexing ? undefined : { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#B27245",
  width: "device-width",
  initialScale: 1,
};

// Menus and listings refresh from WordPress at most this often (seconds); /api/revalidate refreshes them instantly.
export const revalidate = 300;

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const menu = getMenuData(await getCatalog());
  return (
    // suppressHydrationWarning: the client adds a "hydrated" class to <html> once scripts run.
    <html lang="en" suppressHydrationWarning className={`${display.variable} ${sans.variable} ${urdu.variable}`}>
      <body className="paper-grain">
        <StoreProvider>
          <a href="#main" className="sr-only z-[200] rounded-full bg-ink px-4 py-2 text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
            Skip to content
          </a>
          <HideOnAdmin>
            <SmoothScroll />
            <Header menu={menu} />
          </HideOnAdmin>
          <main id="main">{children}</main>
          <HideOnAdmin>
            <Footer />
            <CartDrawer />
            <Toaster />
            <WhatsAppButton />
          </HideOnAdmin>
        </StoreProvider>
        <HideOnAdmin>
          <GoogleAnalytics />
        </HideOnAdmin>
      </body>
    </html>
  );
}
