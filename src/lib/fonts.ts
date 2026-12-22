import {
  Alexandria,
  DM_Sans,
  El_Messiri,
  Fraunces,
  Gelasio,
  IBM_Plex_Sans_Arabic,
  Instrument_Sans,
  Instrument_Serif,
  Inter,
  Montserrat,
  Noto_Kufi_Arabic,
  Readex_Pro,
  Reem_Kufi,
  Space_Grotesk,
  Tajawal,
} from "next/font/google";

/**
 * Every identity direction brings its own typefaces (see src/content/identities.ts and the
 * `[data-identity]` blocks in globals.css). Only the default direction is preloaded; the browser fetches
 * the others when a visitor switches identity, and Arabic files only when Arabic text is on the page.
 */

// "Tide" — the families named in the firm's own brand tokens
const mont = Montserrat({ subsets: ["latin"], variable: "--font-mont", display: "swap" });
const gel = Gelasio({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-gel", display: "swap", preload: false });
const alex = Alexandria({ subsets: ["arabic"], variable: "--font-alex", display: "swap", preload: false });
const plexar = IBM_Plex_Sans_Arabic({ subsets: ["arabic"], weight: ["300", "400", "500", "600"], variable: "--font-plexar", display: "swap", preload: false });

// "Dune"
const frau = Fraunces({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"], variable: "--font-frau", display: "swap", preload: false });
const dms = DM_Sans({ subsets: ["latin"], variable: "--font-dms", display: "swap", preload: false });
const mess = El_Messiri({ subsets: ["arabic"], variable: "--font-mess", display: "swap", preload: false });
const taj = Tajawal({ subsets: ["arabic"], weight: ["400", "500", "700"], variable: "--font-taj", display: "swap", preload: false });

// "Oasis"
const iserif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-iserif", display: "swap", preload: false });
const isans = Instrument_Sans({ subsets: ["latin"], variable: "--font-isans", display: "swap", preload: false });
const reem = Reem_Kufi({ subsets: ["arabic"], variable: "--font-reem", display: "swap", preload: false });
const nkufi = Noto_Kufi_Arabic({ subsets: ["arabic"], variable: "--font-nkufi", display: "swap", preload: false });

// "Signal"
const grot = Space_Grotesk({ subsets: ["latin"], variable: "--font-grot", display: "swap", preload: false });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap", preload: false });
const readex = Readex_Pro({ subsets: ["arabic"], variable: "--font-readex", display: "swap", preload: false });

const families = { mont, gel, alex, plexar, frau, dms, mess, taj, iserif, isans, reem, nkufi, grot, inter, readex };

export const fontVariables = Object.values(families)
  .map((font) => font.variable)
  .join(" ");

/**
 * next/font pairs every family with a metric-matched local fallback ("… Fallback"). Those fallbacks are
 * system fonts that also contain Arabic glyphs, so "Latin font, its fallback, Arabic font" would never
 * reach the Arabic web font. We therefore expose primaries and fallbacks separately (--f-mont and
 * --f-mont-fb, …) and order the stacks in CSS as: Latin primary → Arabic primary → fallbacks.
 * Each script then lands on its own typeface.
 */
const split = (family: string) => {
  const [primary, fallback] = family.split(",").map((part) => part.trim());
  return { primary, fallback: fallback ?? primary };
};

export const fontStackVars = Object.fromEntries(
  Object.entries(families).flatMap(([key, font]) => {
    const { primary, fallback } = split(font.style.fontFamily);
    return [
      [`--f-${key}`, primary],
      [`--f-${key}-fb`, fallback],
    ];
  }),
) as Record<string, string>;
