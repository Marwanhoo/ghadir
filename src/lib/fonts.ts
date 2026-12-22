import { Cormorant_Garamond, IBM_Plex_Sans, IBM_Plex_Sans_Arabic, Markazi_Text } from "next/font/google";

// Latin — preloaded on every page (digits, brand name and addresses use them in Arabic too).
export const displayLatin = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display-latin",
  display: "swap",
});

export const sansLatin = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans-latin",
  display: "swap",
});

// Arabic — fetched on demand through unicode-range, so English pages do not pay for them.
export const displayArabic = Markazi_Text({
  subsets: ["arabic"],
  variable: "--font-display-arabic",
  display: "swap",
  preload: false,
});

export const sansArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans-arabic",
  display: "swap",
  preload: false,
});

export const fontVariables = [displayLatin.variable, sansLatin.variable, displayArabic.variable, sansArabic.variable].join(" ");

/**
 * next/font pairs every family with a metric-matched local fallback ("… Fallback"). Those fallbacks are
 * system fonts that also contain Arabic glyphs, so "Latin font, its fallback, Arabic font" would never
 * reach the Arabic web font. We therefore expose primaries and fallbacks separately and order the stacks
 * in CSS as: Latin primary → Arabic primary → fallbacks. Each script then lands on its own typeface.
 */
const split = (family: string) => {
  const [primary, fallback] = family.split(",").map((part) => part.trim());
  return { primary, fallback: fallback ?? primary };
};

const dl = split(displayLatin.style.fontFamily);
const da = split(displayArabic.style.fontFamily);
const sl = split(sansLatin.style.fontFamily);
const sa = split(sansArabic.style.fontFamily);

export const fontStackVars = {
  "--f-dl": dl.primary,
  "--f-dl-fb": dl.fallback,
  "--f-da": da.primary,
  "--f-da-fb": da.fallback,
  "--f-sl": sl.primary,
  "--f-sl-fb": sl.fallback,
  "--f-sa": sa.primary,
  "--f-sa-fb": sa.fallback,
} as Record<string, string>;
