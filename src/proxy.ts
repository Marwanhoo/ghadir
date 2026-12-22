import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { departmentSlugs } from "@/content/departments";
import { articleSlugs } from "@/content/insights";
import { LOCALE_COOKIE, isLocale, negotiateLocale } from "@/lib/i18n";

/** Routes with a slug, and the only slugs that exist for each. */
const SLUGS: Record<string, readonly string[]> = {
  services: departmentSlugs,
  insights: articleSlugs,
};

/** Paths of the previous WordPress site → their new home (without locale). */
const LEGACY: Record<string, string> = {
  "/about-us": "/about",
  "/our-expertise": "/services",
  "/our-clients": "/about",
  "/lawyers": "/about",
  "/articles": "/insights",
  "/setting-up-a-company-in-dubai": "/services/company-formation",
  "/contact-us": "/contact",
  "/our-offices": "/contact",
  "/united-arab-emirates": "/about",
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
