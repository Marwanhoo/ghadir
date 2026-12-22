import { locale as rootLocale } from "next/root-params";
import { notFound } from "next/navigation";
import { en } from "@/content/en";
import { ar } from "@/content/ar";
import { fr } from "@/content/fr";
import type { Dictionary } from "@/content/en";
import { isLocale, type Locale } from "./i18n";

const dictionaries: Record<Locale, Dictionary> = { en, ar, fr };

/** The locale of the current request, read from the root `[locale]` segment. */
export async function getLocale(): Promise<Locale> {
  const value = await rootLocale();
  if (!isLocale(value)) notFound();
  return value;
}

export const dictionaryFor = (locale: Locale): Dictionary => dictionaries[locale];

/** Locale + copy for the current request. */
export async function getI18n(): Promise<{ locale: Locale; t: Dictionary }> {
  const locale = await getLocale();
  return { locale, t: dictionaries[locale] };
}
