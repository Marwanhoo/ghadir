import type { MetadataRoute } from "next";
import { articleSlugs, getArticles } from "@/content/articles";
import { networkSlugs } from "@/content/network";
import { practiceSlugs } from "@/content/practice";
import { insightHref, networkHref, practiceHref, routes, site } from "@/content/site";
import { href, localeMeta, locales } from "@/lib/i18n";

const url = (path: string) => `${site.url}${path}`;

export default function sitemap(): MetadataRoute.Sitemap {
  const dates = Object.fromEntries(getArticles("en").map((a) => [a.slug, a.date]));
  const paths: { path: string; priority: number; lastModified?: string }[] = [
    { path: routes.home, priority: 1 },
    { path: routes.expertise, priority: 0.9 },
    { path: routes.setup, priority: 0.9 },
    { path: routes.about, priority: 0.8 },
    { path: routes.profile, priority: 0.8 },
    { path: routes.contact, priority: 0.8 },
    { path: routes.team, priority: 0.7 },
    { path: routes.clients, priority: 0.7 },
    { path: routes.offices, priority: 0.7 },
    { path: routes.insights, priority: 0.7 },
    { path: routes.careers, priority: 0.5 },
    ...practiceSlugs.map((slug) => ({ path: practiceHref(slug), priority: 0.8 })),
    ...networkSlugs.map((slug) => ({ path: networkHref(slug), priority: 0.6 })),
    ...articleSlugs.map((slug) => ({ path: insightHref(slug), priority: 0.6, lastModified: dates[slug] })),
    { path: routes.privacy, priority: 0.2 },
    { path: routes.terms, priority: 0.2 },
    { path: routes.notice, priority: 0.2 },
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
