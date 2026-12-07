/** @type {import('next').NextConfig} */
const nextConfig = {
  // A second dev server (e.g. a preview) can set NEXT_DIST_DIR so it does not share .next with the first.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [{ protocol: "https", hostname: "shahpara.pk", pathname: "/wp-content/uploads/**" }],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  // Keep every URL that exists on the live WordPress store working.
  async redirects() {
    return [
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
