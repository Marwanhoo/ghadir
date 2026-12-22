import type { Metadata } from "next";
import { site } from "@/content/site";
import { href, localeMeta, locales, type Locale } from "./i18n";

const abs = (path: string) => `${site.url}${path}`;

/** Canonical + hreflang alternates for a route (path without locale, e.g. "/about"). */
export function alternates(locale: Locale, path: string): Metadata["alternates"] {
  const languages: Record<string, string> = {};
  for (const l of locales) languages[localeMeta[l].hreflang] = abs(href(l, path));
  languages["x-default"] = abs(href("en", path));
  return { canonical: abs(href(locale, path)), languages };
}

export function pageMetadata(opts: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  siteName: string;
  absoluteTitle?: boolean;
  type?: "website" | "article";
  image?: string;
}): Metadata {
  const { locale, path, title, description, siteName } = opts;
  const url = abs(href(locale, path));
  const image = abs(opts.image ?? "/og.png");
  const shareTitle = opts.absoluteTitle ? title : `${title} | ${siteName}`;
  return {
    title: opts.absoluteTitle ? { absolute: title } : title,
    description,
    alternates: alternates(locale, path),
    openGraph: {
      type: opts.type ?? "website",
      url,
      title: shareTitle,
      description,
      siteName,
      locale: localeMeta[locale].og,
      alternateLocale: locales.filter((l) => l !== locale).map((l) => localeMeta[l].og),
      images: [{ url: image, width: 1200, height: 630, alt: siteName }],
    },
    twitter: { card: "summary_large_image", title: shareTitle, description, images: [image] },
  };
}

/** schema.org LegalService for the firm. */
export function organizationJsonLd(locale: Locale, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "LegalService",
    "@id": `${site.url}/#organization`,
    name: site.legalName,
    alternateName: site.name,
    url: abs(href(locale)),
    logo: abs("/icon-512.png"),
    image: abs("/og.png"),
    description,
    email: site.email,
    telephone: site.phone,
    inLanguage: locale,
    areaServed: ["AE", "SA", "QA", "KW", "BH", "OM", "EG", "IN", "GB"],
    address: [
      {
        "@type": "PostalAddress",
        streetAddress: "Creative Tower, P.O. Box 4422",
        addressLocality: "Fujairah",
        addressCountry: "AE",
      },
      {
        "@type": "PostalAddress",
        streetAddress: "Dubai World Trade Centre, Offices 4, 9th Floor",
        addressLocality: "Dubai",
        addressCountry: "AE",
      },
    ],
    sameAs: Object.values(site.social),
    contactPoint: {
      "@type": "ContactPoint",
      telephone: site.phone,
      email: site.email,
      contactType: "customer service",
      availableLanguage: ["English", "Arabic"],
    },
  };
}

export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export function breadcrumbJsonLd(locale: Locale, trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: abs(href(locale, item.path)),
    })),
  };
}

export function articleJsonLd(locale: Locale, a: { title: string; excerpt: string; date: string; slug: string; image: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.excerpt,
    datePublished: a.date,
    inLanguage: locale,
    image: abs(a.image),
    mainEntityOfPage: abs(href(locale, `/insights/${a.slug}`)),
    author: { "@type": "Organization", name: site.legalName, url: site.url },
    publisher: { "@type": "Organization", name: site.legalName, logo: { "@type": "ImageObject", url: abs("/icon-512.png") } },
  };
}
