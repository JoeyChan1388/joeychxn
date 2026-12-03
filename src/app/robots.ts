import type { MetadataRoute } from "next";
import { site } from "@/content/site";

/** Served at /robots.txt. Every crawler, search or AI, may read every page. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
