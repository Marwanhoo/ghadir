"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronDown } from "lucide-react";
import { LocaleFlag } from "@/components/brand/Flags";
import { LOCALE_COOKIE, localeMeta, locales, switchLocalePath, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/** Remembers the visitor's language for the next visit to "/" (read by src/proxy.ts). */
export function rememberLocale(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`;
}

/** Language picker: the current language with its flag, and the other two one click away. */
export function LanguageMenu({ locale, label, align = "end" }: { locale: Locale; label: string; align?: "start" | "end" }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={box} className="relative">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`${label}: ${localeMeta[locale].name}`}
        onClick={() => setOpen((v) => !v)}
        className="flex h-11 items-center gap-2 rounded-full bg-surface ps-3 pe-2.5 text-[0.84rem] font-semibold text-ink shadow-[inset_0_0_0_1px_var(--line)] transition-shadow duration-300 hover:shadow-[inset_0_0_0_1px_var(--line-strong)]"
      >
        <LocaleFlag locale={locale} className="text-[0.95rem]" />
        <span dir="ltr">{localeMeta[locale].short}</span>
        <ChevronDown aria-hidden strokeWidth={2} className={cn("size-3.5 text-muted transition-transform duration-300", open && "rotate-180")} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="menu"
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className={cn("absolute top-[calc(100%+0.5rem)] z-50 w-52 origin-top rounded-2xl bg-surface p-1.5 shadow-lift", align === "end" ? "end-0" : "start-0")}
          >
            {locales.map((l) => (
              <li key={l} role="none">
                <a
                  role="menuitem"
                  href={switchLocalePath(pathname, l)}
                  hrefLang={localeMeta[l].hreflang}
                  lang={l}
                  aria-current={l === locale ? "true" : undefined}
                  onClick={() => rememberLocale(l)}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-3 py-2.5 text-[0.94rem] font-medium transition-colors duration-200",
                    l === locale ? "bg-tint text-ink" : "text-ink-soft hover:bg-sunken hover:text-ink",
                  )}
                >
                  <LocaleFlag locale={l} className="text-[1.15rem]" />
                  <span className="flex-1">{localeMeta[l].name}</span>
                  {l === locale && <Check aria-hidden strokeWidth={2.4} className="size-4 text-accent" />}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
