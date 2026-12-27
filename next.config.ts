import type { NextConfig } from "next";

// Production only: any *.vercel.app host 308s to the custom domain, so only one host can be indexed.
const customHost = (() => {
  try {
    return process.env.NEXT_PUBLIC_SITE_URL ? new URL(process.env.NEXT_PUBLIC_SITE_URL).host : "www.callbrisk.com";
  } catch {
    return "www.callbrisk.com";
  }
})();

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    // Merged pages (audit step 3: one weak industry page per day into its hub). Permanent in every environment.
    const merged = [
      // 21 Dec 2026: /industries/education (0 impressions in 28 days, off the small-business/sales core) -> industries hub.
      { source: "/industries/education", destination: "/industries", statusCode: 301 },
      // 26 Dec 2026 (supervisor order 10, one release): 0 impressions and 0 clicks in 90 days, never fetched by Google;
      // insurance and lending operations sit in the sister brand's lane under the approved brand split.
      { source: "/industries/home-insurance", destination: "/industries", statusCode: 301 },
      { source: "/industries/medicare", destination: "/industries", statusCode: 301 },
      { source: "/industries/mortgage", destination: "/services/lead-generation", statusCode: 301 },
      // 27 Dec 2026 (order 10, release 2 of 2): 6 impressions and 0 clicks in 90 days. Debt relief calls were the page's only
      // Callbrisk service, screened and live-transferred to the firm's specialists; its screening table and TSR rules moved there.
      { source: "/industries/debt-settlement", destination: "/services/live-transfers", statusCode: 301 },
    ];
    if (process.env.VERCEL_ENV !== "production") return merged;
    return [
      ...merged,
      {
        source: "/:path*",
        has: [{ type: "host" as const, value: "(?<sub>.+)\\.vercel\\.app" }],
        destination: `https://${customHost}/:path*`,
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
        ],
      },
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
