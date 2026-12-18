import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const isLive = process.env.NEXT_PUBLIC_SITE_LIVE === "true";
  return isLive
    ? { rules: { userAgent: "*", allow: "/" } }
    : { rules: { userAgent: "*", disallow: "/" } };
}
