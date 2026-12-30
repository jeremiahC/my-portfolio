/** Nothing is indexed until launch is approved: set NEXT_PUBLIC_SITE_LIVE=true. */
export const isLive = process.env.NEXT_PUBLIC_SITE_LIVE === "true";

/** Public address of the site, for canonical, sitemap and social links. */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
