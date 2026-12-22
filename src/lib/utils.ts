import type { Locale } from "./i18n";

export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

/** "Step {current} of {total}" + { current: 2, total: 7 } */
export function fmt(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(vars[key] ?? ""));
}

export function formatDate(locale: Locale, iso: string, style: "long" | "short" = "long"): string {
  const tag = locale === "ar" ? "ar-AE-u-nu-latn" : "en-GB";
  return new Intl.DateTimeFormat(tag, {
    day: "numeric",
    month: style === "long" ? "long" : "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`));
}

export const pad2 = (n: number) => String(n).padStart(2, "0");

/** Splits "Counsel for every stage of *business.*" into plain / accented segments. */
export function splitAccent(text: string): { text: string; accent: boolean }[] {
  return text
    .split(/(\*[^*]+\*)/g)
    .filter(Boolean)
    .map((part) =>
      part.startsWith("*") && part.endsWith("*") ? { text: part.slice(1, -1), accent: true } : { text: part, accent: false },
    );
}

export const stripAccent = (text: string) => text.replace(/\*/g, "");
