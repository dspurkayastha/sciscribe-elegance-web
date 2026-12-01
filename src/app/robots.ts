import type { MetadataRoute } from "next";
import { isProduction, site } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  if (!isProduction) return { rules: [{ userAgent: "*", disallow: "/" }] };
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/thank-you"] },
      { userAgent: ["GPTBot", "Google-Extended", "CCBot", "anthropic-ai"], disallow: "/" },
    ],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
