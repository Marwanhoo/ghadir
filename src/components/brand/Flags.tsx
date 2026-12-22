import type { Locale } from "@/lib/i18n";
import { localeMeta } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type FlagCode = "ae" | "gb" | "fr";

/** Small flags for the language menu, drawn in a common 3:2 box. Flags never mirror in right-to-left pages. */
export function Flag({ code, className }: { code: FlagCode; className?: string }) {
  const cls = cn("h-[1.05em] w-[1.5em] shrink-0 overflow-hidden rounded-[0.2em] shadow-[0_0_0_1px_rgb(0_0_0/0.08)]", className);
  if (code === "ae") {
    return (
      <svg viewBox="0 0 60 40" className={cls} aria-hidden preserveAspectRatio="none">
        <rect width="60" height="13.34" x="0" y="0" fill="#00732f" />
        <rect width="60" height="13.34" x="0" y="13.33" fill="#ffffff" />
        <rect width="60" height="13.34" x="0" y="26.66" fill="#000000" />
        <rect width="15" height="40" fill="#e8112d" />
      </svg>
    );
  }
  if (code === "fr") {
    return (
      <svg viewBox="0 0 60 40" className={cls} aria-hidden preserveAspectRatio="none">
        <rect width="20" height="40" fill="#0055a4" />
        <rect width="20" height="40" x="20" fill="#ffffff" />
        <rect width="20" height="40" x="40" fill="#ef4135" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 60 40" className={cls} aria-hidden preserveAspectRatio="none">
      <rect width="60" height="40" fill="#012169" />
      <path d="M0 0 60 40M60 0 0 40" stroke="#ffffff" strokeWidth="8" />
      <path d="M0 0 60 40M60 0 0 40" stroke="#c8102e" strokeWidth="3" />
      <path d="M30 0V40M0 20H60" stroke="#ffffff" strokeWidth="13" />
      <path d="M30 0V40M0 20H60" stroke="#c8102e" strokeWidth="7.5" />
    </svg>
  );
}

export const LocaleFlag = ({ locale, className }: { locale: Locale; className?: string }) => (
  <Flag code={localeMeta[locale].flag} className={className} />
);
