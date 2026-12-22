"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, LayoutGrid, Lightbulb, Map as MapIcon, Palette, PenTool, RotateCcw, Play, SlidersHorizontal, X } from "lucide-react";
import { LocaleFlag } from "@/components/brand/Flags";
import { identities, logoConcepts, type LogoId } from "@/content/identities";
import { routes } from "@/content/site";
import { href, localeMeta, locales, switchLocalePath, type Locale } from "@/lib/i18n";
import { lockScroll } from "@/lib/scroll";
import { replayIntro, resetStudio, setIdentity, setLogo, useIdentity, useLogo } from "@/lib/studio-store";
import { cn } from "@/lib/utils";
import { rememberLocale } from "./LanguageMenu";

type Labels = {
  button: string;
  title: string;
  lead: string;
  identity: string;
  logo: string;
  boards: string;
  overview: string;
  logoLab: string;
  identitySheet: string;
  plan: string;
  ideas: string;
  replay: string;
  reset: string;
  note: string;
  language: string;
  close: string;
};

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * The presentation studio: a floating button that opens a drawer where the firm can switch identity
 * direction and logo concept live, and jump to the boards (logo lab, identity sheets, plan, ideas).
 * `marks` are the six logo marks, rendered on the server and handed in by the layout.
 */
export function StudioPanel({ locale, labels, marks }: { locale: Locale; labels: Labels; marks: Record<LogoId, ReactNode> }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const identity = useIdentity();
  const logo = useLogo();

  useEffect(() => {
    if (!open) return;
    const release = lockScroll();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      release();
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const boards = [
    { label: labels.overview, path: routes.studio, Icon: LayoutGrid },
    { label: labels.logoLab, path: routes.studioLogo, Icon: PenTool },
    { label: labels.identitySheet, path: routes.studioIdentity, Icon: Palette },
    { label: labels.plan, path: routes.studioPlan, Icon: MapIcon },
    { label: labels.ideas, path: routes.studioIdeas, Icon: Lightbulb },
  ];
  const heading = "t-label mb-3 text-muted";

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
        style={{ "--d": 1700 } as React.CSSProperties}
        className="no-print enter-pop group fixed bottom-6 start-6 z-40 flex h-14 items-center gap-3 rounded-full bg-brand ps-2 pe-5 text-[0.88rem] font-semibold text-on-brand shadow-lift transition-transform duration-500 ease-expo hover:scale-105"
      >
        <span className="grid size-10 place-items-center rounded-full bg-accent text-on-accent">
          <SlidersHorizontal aria-hidden strokeWidth={2} className="size-[1.1rem] transition-transform duration-700 ease-expo group-hover:rotate-180" />
        </span>
        {labels.button}
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="scrim"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              onClick={() => setOpen(false)}
              className="no-print fixed inset-0 z-[70] bg-[rgb(10_16_22/0.45)] backdrop-blur-[3px]"
            />
            <motion.aside
              key="panel"
              role="dialog"
              aria-modal="true"
              aria-label={labels.title}
              data-lenis-prevent
              initial={{ x: "var(--from)", opacity: 0.6 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "var(--from)", opacity: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="no-print fixed inset-y-3 start-3 z-[80] flex w-[27rem] flex-col overflow-hidden rounded-[1.75rem] bg-bg shadow-lift [--from:-105%] rtl:[--from:105%]"
            >
              <div className="flex items-start justify-between gap-4 px-6 pb-4 pt-6">
                <div>
                  <h2 className="t-h3">{labels.title}</h2>
                  <p className="mt-1.5 text-[0.9rem] text-ink-soft">{labels.lead}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label={labels.close}
                  className="grid size-10 shrink-0 place-items-center rounded-full bg-surface text-ink shadow-[inset_0_0_0_1px_var(--line)] transition-transform duration-500 ease-expo hover:rotate-90"
                >
                  <X aria-hidden strokeWidth={2} className="size-4" />
                </button>
              </div>

              <div className="flex-1 space-y-7 overflow-y-auto overscroll-contain px-6 pb-6">
                {/* identity directions — each card is drawn in its own colours and typeface */}
                <section>
                  <h3 className={heading}>{labels.identity}</h3>
                  <div className="grid grid-cols-2 gap-2.5">
                    {identities.map((item) => {
                      const active = item.id === identity;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          data-identity={item.id}
                          aria-pressed={active}
                          onClick={(e) => setIdentity(item.id, { x: e.clientX, y: e.clientY })}
                          className={cn(
                            "group relative rounded-2xl bg-bg p-3.5 text-start text-ink transition-all duration-500 ease-expo",
                            active ? "shadow-[inset_0_0_0_2px_var(--accent)]" : "shadow-[inset_0_0_0_1px_var(--line-strong)] hover:-translate-y-0.5",
                          )}
                        >
                          <span className="flex">
                            {item.swatches.map((hex, i) => (
                              <span
                                key={hex}
                                className="-ms-2 block size-8 rounded-full border-2 border-bg transition-transform duration-500 ease-expo first:ms-0 group-hover:translate-x-(--shift) rtl:group-hover:-translate-x-(--shift)"
                                style={{ background: hex, "--shift": `${i * 3}px` } as React.CSSProperties}
                              />
                            ))}
                          </span>
                          <span className="mt-3 block font-display text-[1.25rem] leading-none [font-weight:var(--dw)] lang-ar:leading-normal">{item.name[locale]}</span>
                          <span className="mt-1 block text-[0.76rem] leading-snug text-muted lang-ar:text-[0.84rem]">{item.mood[locale]}</span>
                          {active && (
                            <span className="absolute end-3 top-3 grid size-5 place-items-center rounded-full bg-accent text-on-accent">
                              <Check aria-hidden strokeWidth={3} className="size-3" />
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </section>

                {/* logo concepts */}
                <section>
                  <h3 className={heading}>{labels.logo}</h3>
                  <div className="grid grid-cols-3 gap-2.5">
                    {logoConcepts.map((concept) => {
                      const active = concept.id === logo;
                      return (
                        <button
                          key={concept.id}
                          type="button"
                          aria-pressed={active}
                          title={concept.idea[locale]}
                          onClick={() => setLogo(concept.id)}
                          className={cn(
                            "lg-hover relative flex flex-col items-center gap-2.5 rounded-2xl bg-surface px-2 pb-3 pt-4 text-ink transition-all duration-500 ease-expo",
                            active ? "shadow-[inset_0_0_0_2px_var(--accent)]" : "shadow-[inset_0_0_0_1px_var(--line)] hover:-translate-y-0.5",
                          )}
                        >
                          <span className="grid h-11 place-items-center">{marks[concept.id]}</span>
                          <span className="text-[0.76rem] font-semibold leading-tight lang-ar:text-[0.84rem]">{concept.name[locale]}</span>
                        </button>
                      );
                    })}
                  </div>
                </section>

                {/* boards */}
                <section>
                  <h3 className={heading}>{labels.boards}</h3>
                  <ul className="overflow-hidden rounded-2xl bg-surface shadow-[inset_0_0_0_1px_var(--line)]">
                    {boards.map(({ label, path, Icon }) => {
                      const target = href(locale, path);
                      const current = pathname === target;
                      return (
                        <li key={path} className="border-b border-line last:border-b-0">
                          <Link
                            href={target}
                            onClick={() => setOpen(false)}
                            aria-current={current ? "page" : undefined}
                            className={cn("group flex items-center gap-3.5 px-4 py-3.5 text-[0.94rem] font-semibold transition-colors duration-300 hover:bg-tint", current && "bg-tint")}
                          >
                            <span className="grid size-9 place-items-center rounded-xl bg-accent-soft text-accent">
                              <Icon aria-hidden strokeWidth={1.9} className="size-[1.05rem]" />
                            </span>
                            <span className="flex-1">{label}</span>
                            <span aria-hidden className="text-muted transition-transform duration-500 ease-expo group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1">
                              →
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </section>

                {/* language */}
                <section>
                  <h3 className={heading}>{labels.language}</h3>
                  <div className="grid grid-cols-3 gap-2.5">
                    {locales.map((l) => (
                      <a
                        key={l}
                        href={switchLocalePath(pathname, l)}
                        lang={l}
                        onClick={() => rememberLocale(l)}
                        aria-current={l === locale ? "true" : undefined}
                        className={cn(
                          "flex flex-col items-center gap-2 rounded-2xl bg-surface py-3.5 text-[0.84rem] font-semibold transition-all duration-500 ease-expo",
                          l === locale ? "shadow-[inset_0_0_0_2px_var(--accent)]" : "shadow-[inset_0_0_0_1px_var(--line)] hover:-translate-y-0.5",
                        )}
                      >
                        <LocaleFlag locale={l} className="text-[1.5rem]" />
                        {localeMeta[l].name}
                      </a>
                    ))}
                  </div>
                </section>
              </div>

              <div className="flex items-center gap-2.5 border-t border-line px-6 py-4">
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    replayIntro();
                  }}
                  className="flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-brand text-[0.84rem] font-semibold text-on-brand transition-transform duration-300 hover:scale-[1.02]"
                >
                  <Play aria-hidden strokeWidth={2.2} className="size-3.5" />
                  {labels.replay}
                </button>
                <button
                  type="button"
                  onClick={(e) => resetStudio({ x: e.clientX, y: e.clientY })}
                  className="flex h-11 items-center justify-center gap-2 rounded-full px-4 text-[0.84rem] font-semibold text-ink shadow-[inset_0_0_0_1px_var(--line-strong)] transition-colors duration-300 hover:bg-surface"
                >
                  <RotateCcw aria-hidden strokeWidth={2.2} className="size-3.5" />
                  {labels.reset}
                </button>
              </div>
              <p className="px-6 pb-4 text-center text-[0.74rem] text-muted lang-ar:text-[0.82rem]">{labels.note}</p>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
