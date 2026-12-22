export const locales = ["en", "ar", "fr"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";
export const LOCALE_COOKIE = "NEXT_LOCALE";

/** `flag` names the drawing in components/brand/Flags; `intl` is the tag used to format dates and numbers. */
export const localeMeta: Record<
  Locale,
  { name: string; short: string; dir: "ltr" | "rtl"; og: string; hreflang: string; flag: "gb" | "ae" | "fr"; intl: string }
> = {
  en: { name: "English", short: "EN", dir: "ltr", og: "en_AE", hreflang: "en", flag: "gb", intl: "en-GB" },
  ar: { name: "العربية", short: "ع", dir: "rtl", og: "ar_AE", hreflang: "ar", flag: "ae", intl: "ar-AE-u-nu-latn" },
  fr: { name: "Français", short: "FR", dir: "ltr", og: "fr_FR", hreflang: "fr", flag: "fr", intl: "fr-FR" },
};

export const isLocale = (value: string | undefined | null): value is Locale =>
  !!value && (locales as readonly string[]).includes(value);

export const dirOf = (locale: Locale) => localeMeta[locale].dir;

/** One value per language. Content files use this so the three texts of an item sit side by side. */
export type Localized<T = string> = Record<Locale, T>;
export const pick = <T>(value: Localized<T>, locale: Locale): T => value[locale];

/** Prefix an app path ("/about") with a locale ("/ar/about"). */
export function href(locale: Locale, path = "/"): string {
  const clean = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  return `/${locale}${clean}`;
}

/** Swap the locale segment of a pathname, keeping the rest. */
export function switchLocalePath(pathname: string, to: Locale): string {
  const parts = pathname.split("/");
  if (isLocale(parts[1])) {
    parts[1] = to;
    return parts.join("/") || `/${to}`;
  }
  return href(to, pathname);
}

/** Pick the best supported locale from an Accept-Language header. */
export function negotiateLocale(header: string | null | undefined): Locale {
  if (!header) return defaultLocale;
  const ranked = header
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().split(";");
      const q = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
      const weight = q ? Number.parseFloat(q.slice(2)) : 1;
      return { tag: tag.toLowerCase(), weight: Number.isFinite(weight) ? weight : 0 };
    })
    .filter((entry) => entry.tag && entry.weight > 0)
    .sort((a, b) => b.weight - a.weight);
  for (const { tag } of ranked) {
    const base = tag.split("-")[0];
    if (isLocale(base)) return base;
  }
  return defaultLocale;
}
