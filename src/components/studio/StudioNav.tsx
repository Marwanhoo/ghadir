import Link from "next/link";
import type { CSSProperties } from "react";
import { SplitWords } from "@/components/ui/Text";
import type { Dictionary } from "@/content/en";
import { routes } from "@/content/site";
import { href, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type Board = "overview" | "logo" | "identity" | "plan" | "ideas";

/** The head shared by the studio boards: tabs to move between them, then the board's title. */
export function StudioHead({ locale, t, current, eyebrow, title, lead }: { locale: Locale; t: Dictionary; current: Board; eyebrow: string; title: string; lead: string }) {
  const tabs: { id: Board; label: string; path: string }[] = [
    { id: "overview", label: t.studio.overview, path: routes.studio },
    { id: "logo", label: t.studio.logoLab, path: routes.studioLogo },
    { id: "identity", label: t.studio.identitySheet, path: routes.studioIdentity },
    { id: "plan", label: t.studio.plan, path: routes.studioPlan },
    { id: "ideas", label: t.studio.ideas, path: routes.studioIdeas },
  ];
  const d = (ms: number) => ({ "--d": ms }) as CSSProperties;
  return (
    <header className="relative overflow-clip pb-16 pt-[calc(var(--header-h)+2.5rem)]">
      <div aria-hidden className="dot-grid pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(60%_70%_at_50%_20%,#000,transparent)]" />
      <div className="container-x relative">
        <nav aria-label={t.studio.title} className="enter flex justify-center" style={d(60)}>
          <ul className="flex items-center gap-1 rounded-full bg-surface p-1.5 shadow-soft">
            {tabs.map((tab) => (
              <li key={tab.id}>
                <Link
                  href={href(locale, tab.path)}
                  aria-current={tab.id === current ? "page" : undefined}
                  className={cn(
                    "flex h-10 items-center rounded-full px-5 text-[0.86rem] font-semibold transition-colors duration-300 lang-ar:text-[0.96rem]",
                    tab.id === current ? "bg-brand text-on-brand" : "text-ink-soft hover:bg-tint hover:text-ink",
                  )}
                >
                  {tab.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-14 flex flex-col items-center text-center">
          <p className="enter t-eyebrow flex items-center gap-3" style={d(140)}>
            <span aria-hidden className="h-[2px] w-7 rounded-full bg-accent" />
            {eyebrow}
            <span aria-hidden className="h-[2px] w-7 rounded-full bg-accent" />
          </p>
          <h1 className="t-h1 mt-6 max-w-[17ch] text-ink">
            <SplitWords text={title} mode="enter" delay={220} />
          </h1>
          <p className="enter t-lead mt-7 max-w-2xl" style={d(620)}>
            {lead}
          </p>
        </div>
      </div>
    </header>
  );
}
