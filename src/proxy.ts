import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { articleSlugs } from "@/content/articles";
import { networkSlugs } from "@/content/network";
import { practiceSlugs } from "@/content/practice";
import { LOCALE_COOKIE, isLocale, negotiateLocale } from "@/lib/i18n";

/** Routes with a slug, and the only slugs that exist for each. */
const SLUGS: Record<string, readonly string[]> = {
  expertise: practiceSlugs,
  network: networkSlugs,
  insights: articleSlugs,
};

/** Paths of the previous WordPress site → their new home (without locale). */
const LEGACY: Record<string, string> = {
  "/about-us": "/about",
  "/our-expertise": "/expertise",
  "/our-clients": "/clients",
  "/lawyers": "/team",
  "/articles": "/insights",
  "/setting-up-a-company-in-dubai": "/insights/setting-up-a-company-in-dubai",
  "/contact-us": "/contact",
  "/our-offices": "/offices",
  "/terms-and-condition": "/terms",
  "/united-arab-emirates": "/network/uae",
  "/uk": "/network/uk",
  "/ksa": "/network/ksa",
  "/kuwait": "/network/kuwait",
  "/qatar": "/network/qatar",
  "/egypt": "/network/egypt",
  "/oman": "/network/oman",
  "/bahrain": "/network/bahrain",
  "/india": "/network/india",
};

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const [, first, section, slug, ...deeper] = pathname.replace(/\/+$/, "").split("/");
  if (isLocale(first)) {
    // An unknown slug would otherwise stream a "soft" 404 with status 200. Hand it to the catch-all
    // route instead, which answers with a real 404 and the localized not-found page.
    const known = section ? SLUGS[section] : undefined;
    if (known && slug && (deeper.length > 0 || !known.includes(slug))) {
      const url = request.nextUrl.clone();
      url.pathname = `/${first}/not-found/${section}`;
      return NextResponse.rewrite(url);
    }
    return;
  }

  const cookie = request.cookies.get(LOCALE_COOKIE)?.value;
  const locale = isLocale(cookie) ? cookie : negotiateLocale(request.headers.get("accept-language"));

  const bare = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  const legacy = LEGACY[bare];
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${legacy ?? (bare === "/" ? "" : bare)}`;
  return NextResponse.redirect(url, legacy ? 308 : 307);
}

export const config = {
  // everything except Next internals, API routes and files with an extension
  matcher: ["/((?!_next/|api/|.*\\.[\\w]+$).*)"],
};
