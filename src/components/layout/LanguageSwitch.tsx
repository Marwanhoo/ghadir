"use client";

import { usePathname } from "next/navigation";
import { Languages } from "lucide-react";
import { LOCALE_COOKIE, localeMeta, otherLocale, switchLocalePath, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/** Links to the same page in the other language and remembers the choice. */
export function LanguageSwitch({ locale, label, className, compact = false }: { locale: Locale; label: string; className?: string; compact?: boolean }) {
  const pathname = usePathname();
  const target = otherLocale(locale);
  const meta = localeMeta[target];

  return (
    <a
      href={switchLocalePath(pathname, target)}
      hrefLang={meta.hreflang}
      lang={target}
      aria-label={`${label}: ${meta.name}`}
      onClick={() => {
        document.cookie = `${LOCALE_COOKIE}=${target}; path=/; max-age=31536000; SameSite=Lax`;
      }}
      className={cn(
        "group inline-flex h-10 items-center gap-2 rounded-full border border-line px-3.5 text-[0.8rem] font-medium text-ink transition-colors duration-300 hover:border-accent hover:text-accent-ink",
        className,
      )}
    >
      <Languages aria-hidden strokeWidth={1.5} className="size-4 opacity-70" />
      <span className={cn(target === "ar" ? "font-arabic text-[0.95rem] leading-none" : "tracking-[0.08em]")}>{compact ? meta.short : meta.name}</span>
    </a>
  );
}
