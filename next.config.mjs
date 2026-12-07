// Where WordPress lives, and where this site lives (see lib/site.ts). They are the same domain until
// this site takes over shahpara.pk and WordPress moves to a subdomain.
const WP = new URL(process.env.NEXT_PUBLIC_WP_ORIGIN ?? process.env.WC_ORIGIN ?? "https://shahpara.pk");
const SITE = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://shahpara.pk");
const wordpressIsElsewhere = WP.hostname !== SITE.hostname;

// Once WordPress has its own address, links to it that still use the main domain must follow it there.
// (Never while both share one domain: that would redirect the store's own files to themselves.)
const wordpressRedirects = wordpressIsElsewhere
  ? [
      // Photos: old links, emails and Google Images all point at shahpara.pk/wp-content/uploads/…
      { source: "/wp-content/uploads/:path*", destination: `${WP.origin}/wp-content/uploads/:path*`, permanent: true },
      // The owner's dashboard, for anyone who types the old address.
      { source: "/wp-admin", destination: `${WP.origin}/wp-admin/`, permanent: false },
      { source: "/wp-admin/:path*", destination: `${WP.origin}/wp-admin/:path*`, permanent: false },
      { source: "/wp-login.php", destination: `${WP.origin}/wp-login.php`, permanent: false },
    ]
  : [];

/** @type {import('next').NextConfig} */
const nextConfig = {
  // A second dev server (e.g. a preview) can set NEXT_DIST_DIR so it does not share .next with the first.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  images: {
    formats: ["image/avif", "image/webp"],
    // Product photos come from WordPress. shahpara.pk stays allowed for the saved catalogue snapshot.
    remotePatterns: [...new Set(["shahpara.pk", WP.hostname])].map((hostname) => ({ protocol: "https", hostname, pathname: "/wp-content/uploads/**" })),
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  // Keep every URL that exists on the live WordPress store working.
  async redirects() {
    return [
      ...wordpressRedirects,
      { source: "/about", destination: "/about-us", permanent: true },
      { source: "/contact", destination: "/contact-us", permanent: true },
      { source: "/ramadan", destination: "/occasions/ramadan", permanent: true },
      { source: "/eid-204", destination: "/occasions/eid", permanent: true },
      { source: "/mothers-day-2", destination: "/occasions/mothers-day", permanent: true },
      { source: "/forhim", destination: "/occasions/for-him", permanent: true },
      { source: "/mere-mahboob", destination: "/occasions/mere-mahboob", permanent: true },
      { source: "/naqsh-e-khass", destination: "/product-category/naqsh-e-khass", permanent: true },
      { source: "/b-w-2", destination: "/product-category/bw", permanent: true },
      { source: "/album", destination: "/product-category/album", permanent: true },
      { source: "/tags", destination: "/product-category/tags", permanent: true },
      { source: "/my-account", destination: "/cart", permanent: false },
      { source: "/my-account/:path*", destination: "/cart", permanent: false },
      // Old WooCommerce filter links (/shop?category=card) go to the matching category page.
      { source: "/shop", has: [{ type: "query", key: "category", value: "(?<category>.+)" }], destination: "/product-category/:category", permanent: true },
      // WordPress URLs that have no page of their own here: send them somewhere useful rather than to a 404.
      { source: "/shop/page/:n", destination: "/shop", permanent: true },
      { source: "/product-category/:slug/page/:n", destination: "/product-category/:slug", permanent: true },
      { source: "/product-tag/:slug*", destination: "/shop", permanent: true },
      { source: "/author/:slug*", destination: "/about-us", permanent: true },
      { source: "/sample-page", destination: "/", permanent: true },
      { source: "/tempate", destination: "/shop", permanent: true },
      { source: "/feed", destination: "/", permanent: true },
    ];
  },
  // Browser caching for files that are not fingerprinted by the build. (Everything under
  // /_next/static is already cached for a year by Next.js, and optimised images for 30 days.)
  async headers() {
    return [
      { source: "/reviews/:file(.+\\.webp)", headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }] },
    ];
  },
};

export default nextConfig;
