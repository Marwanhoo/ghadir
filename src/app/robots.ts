import type { MetadataRoute } from "next";
import { routes, site } from "@/content/site";
import { locales } from "@/lib/i18n";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", ...locales.map((l) => `/${l}${routes.studio}`)] }],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
