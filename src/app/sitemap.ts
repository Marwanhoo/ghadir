import type { MetadataRoute } from "next";
import { departmentSlugs } from "@/content/departments";
import { articleSlugs, getArticles } from "@/content/insights";
import { insightHref, routes, serviceHref, site } from "@/content/site";
import { href, localeMeta, locales } from "@/lib/i18n";

const url = (path: string) => `${site.url}${path}`;

/** Public pages only: the presentation studio is left out (and blocked in robots.ts). */
export default function sitemap(): MetadataRoute.Sitemap {
  const dates = Object.fromEntries(getArticles("en").map((a) => [a.slug, a.date]));
  const paths: { path: string; priority: number; lastModified?: string }[] = [
    { path: routes.home, priority: 1 },
    { path: routes.services, priority: 0.9 },
    { path: routes.book, priority: 0.9 },
    { path: routes.about, priority: 0.8 },
    { path: routes.contact, priority: 0.8 },
    { path: routes.insights, priority: 0.7 },
    ...departmentSlugs.map((slug) => ({ path: serviceHref(slug), priority: 0.8 })),
    ...articleSlugs.map((slug) => ({ path: insightHref(slug), priority: 0.6, lastModified: dates[slug] })),
  ];

  return paths.flatMap(({ path, priority, lastModified }) =>
    locales.map((locale) => ({
      url: url(href(locale, path)),
      lastModified,
      changeFrequency: "monthly" as const,
      priority,
      alternates: {
        languages: Object.fromEntries(locales.map((l) => [localeMeta[l].hreflang, url(href(l, path))])),
      },
    })),
  );
}
