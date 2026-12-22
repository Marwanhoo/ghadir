"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { ChevronDown } from "lucide-react";
import { DEFAULT_COUNTRY, DIAL_CODES, SUGGESTED_COUNTRIES, composePhone, dialOf, flagOf, splitInternational } from "@/content/dial-codes";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { toLatinDigits } from "@/lib/validation";

type Labels = { phoneCountry: string; phoneSuggested: string; phoneAll: string };
type Country = { iso: string; dial: string; name: string };

const noop = () => () => {};
/** False on the server and while hydrating, true afterwards — so both render the same HTML first. */
const useHydrated = () =>
  useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );

/** Country names in the visitor's language, straight from the browser. A few read better in their short form. */
function countryNamer(locale: Locale): (iso: string) => string {
  const SHORT = ["PS", "HK", "MO"];
  try {
    const long = new Intl.DisplayNames([locale], { type: "region" });
    const short = new Intl.DisplayNames([locale], { type: "region", style: "short" });
    return (iso) => (SHORT.includes(iso) ? short : long).of(iso) ?? iso;
  } catch {
    return (iso) => iso;
  }
}

/**
 * Phone number with a country code. The code is a real <select> stretched invisibly over the flag and
 * "+971", so phones show their native picker and keyboards work as expected; the number is typed beside it.
 * A number typed or pasted in international form ("+44 …", "0044 …") selects its country by itself.
 * The form receives one field, `phone`, in the form "+971 50 123 4567".
 */
export function PhoneField({ id, locale, labels, error }: { id: string; locale: Locale; labels: Labels; error?: string }) {
  const hydrated = useHydrated();
  const [iso, setIso] = useState(DEFAULT_COUNTRY);
  const [national, setNational] = useState("");
  const dial = dialOf(iso);

  // The full list is built in the browser only: names come from the visitor's own browser, and the page
  // does not have to carry two hundred options in its HTML.
  const countries = useMemo(() => {
    if (!hydrated) return null;
    const name = countryNamer(locale);
    const all: Country[] = DIAL_CODES.map((c) => ({ ...c, name: name(c.iso) }));
    const collator = new Intl.Collator(locale);
    return {
      suggested: SUGGESTED_COUNTRIES.flatMap((code) => all.find((c) => c.iso === code) ?? []),
      all: [...all].sort((a, b) => collator.compare(a.name, b.name)),
    };
  }, [hydrated, locale]);

  // "+971" must stay left-to-right inside an Arabic option
  const option = (c: Country) => (locale === "ar" ? `${c.name} (\u2066+${c.dial}\u2069)` : `${c.name} (+${c.dial})`);

  function onNumber(typed: string) {
    // digits from an Arabic keypad become 0-9; anything that is not part of a phone number is ignored
    const value = toLatinDigits(typed).replace(/[^\d\s()+.-]/g, "");
    const split = splitInternational(value, iso);
    if (split) {
      setIso(split.iso);
      setNational(split.national);
    } else {
      setNational(value);
    }
  }

  return (
    <div
      dir="ltr"
      className={cn(
        "flex h-[3.4rem] items-center rounded-[calc(var(--r-card)*0.5)] bg-surface px-3 transition-shadow duration-300",
        error ? "shadow-[inset_0_0_0_2px_var(--danger)]" : "shadow-[inset_0_0_0_1px_var(--line-strong)] focus-within:shadow-[inset_0_0_0_2px_var(--accent)]",
      )}
    >
      <div className="relative me-1.5 flex shrink-0 items-center gap-1.5 rounded-md px-1.5 py-2 font-medium text-ink has-[select:focus-visible]:outline-2 has-[select:focus-visible]:outline-accent">
        <span aria-hidden className="text-[1.2rem] leading-none">
          {flagOf(iso)}
        </span>
        <span>+{dial}</span>
        <ChevronDown aria-hidden strokeWidth={1.5} className="size-3.5 text-muted" />
        <select
          aria-label={labels.phoneCountry}
          autoComplete="tel-country-code"
          dir={locale === "ar" ? "rtl" : "ltr"}
          value={iso}
          onChange={(e) => setIso(e.target.value)}
          className="absolute inset-0 size-full cursor-pointer appearance-none opacity-0"
        >
          {countries ? (
            <>
              <optgroup label={labels.phoneSuggested}>
                {countries.suggested.map((c) => (
                  <option key={c.iso} value={c.iso}>
                    {option(c)}
                  </option>
                ))}
              </optgroup>
              <optgroup label={labels.phoneAll}>
                {countries.all.map((c) => (
                  <option key={c.iso} value={c.iso}>
                    {option(c)}
                  </option>
                ))}
              </optgroup>
            </>
          ) : (
            <option value={iso}>+{dial}</option>
          )}
        </select>
      </div>
      <span aria-hidden className="h-5 w-px shrink-0 bg-line-strong" />
      <input
        id={id}
        data-field="phone"
        type="tel"
        inputMode="tel"
        autoComplete="tel-national"
        value={national}
        onChange={(e) => onNumber(e.target.value)}
        placeholder={iso === DEFAULT_COUNTRY ? "50 123 4567" : undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className="h-full min-w-0 flex-1 bg-transparent ps-3 text-ink placeholder:text-muted/75 focus:outline-none"
      />
      <input type="hidden" name="phone" value={composePhone(iso, national)} />
    </div>
  );
}
