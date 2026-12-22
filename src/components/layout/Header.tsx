"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll } from "motion/react";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { LanguageSwitch } from "./LanguageSwitch";
import { ThemeToggle } from "./ThemeToggle";
import { href, type Locale } from "@/lib/i18n";
import { cn, pad2 } from "@/lib/utils";
import { lockScroll } from "@/lib/scroll";

export type NavItem = { label: string; path: string; mega?: boolean };

type Props = {
  locale: Locale;
  items: NavItem[];
  extra: NavItem[];
  practice: { slug: string; title: string }[];
  labels: {
    menu: string;
    close: string;
    primary: string;
    language: string;
    themeLight: string;
    themeDark: string;
    consult: string;
    allAreas: string;
    megaLead: string;
    whatsapp: string;
  };
  contact: { phone: string; phoneDisplay: string; email: string; whatsapp: string };
};

const EASE = [0.16, 1, 0.3, 1] as const;

export function Header({ locale, items, extra, practice, labels, contact }: Props) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [overDark, setOverDark] = useState(true); // every page opens on a dark band
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const megaTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const bar = useRef<HTMLDivElement>(null);
  const burger = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll();

  // The bar stays in view at all times (navigation and the consultation button are always one tap away);
  // once the page has moved it tightens into a slimmer, solid version of itself.
  useEffect(() => {
    let frame = 0;
    // Full-width bands that can sit under the bar, in paint order: dark surfaces and the "sheets" that slide
    // over them. Whichever is on top at the bar's position decides whether the bar wears its dark or light tone.
    const zones = Array.from(document.querySelectorAll<HTMLElement>("main .surface-dark, main .sheet"));
    const page = document.querySelector<HTMLElement>("main");
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 24);
      const probe = (bar.current?.offsetHeight ?? 64) / 2;
      const wide = window.innerWidth * 0.9;
      let dark = false;
      for (const zone of zones) {
        const r = zone.getBoundingClientRect();
        if (r.width >= wide && r.top <= probe && r.bottom > probe) dark = zone.classList.contains("surface-dark");
      }
      // past the end of the page, the bar sits over the (dark) footer revealed beneath it
      if (page && page.getBoundingClientRect().bottom <= probe) dark = true;
      setOverDark(dark);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const release = lockScroll();
    const toggle = burger.current;
    // keep keyboard focus inside the open menu (the toggle stays reachable so it can be closed)
    const focusables = () => [toggle, ...(menu.current?.querySelectorAll<HTMLElement>("a[href], button") ?? [])].filter((el): el is HTMLElement => !!el);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return setOpen(false);
      if (e.key !== "Tab") return;
      const items = focusables();
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      release();
      window.removeEventListener("keydown", onKey);
      toggle?.focus({ preventScroll: true });
    };
  }, [open]);

  const openMega = () => {
    if (megaTimer.current) clearTimeout(megaTimer.current);
    setMega(true);
  };
  const closeMega = (delay = 140) => {
    if (megaTimer.current) clearTimeout(megaTimer.current);
    megaTimer.current = setTimeout(() => setMega(false), delay);
  };

  const isActive = (path: string) => {
    const target = href(locale, path);
    return path === "/" ? pathname === target : pathname === target || pathname.startsWith(`${target}/`);
  };

  const solid = (scrolled || mega) && !open;
  const dark = (overDark || open) && !mega;

  return (
    <>
      <header
        className="no-print fixed inset-x-0 top-0 z-50"
        onKeyDown={(e) => e.key === "Escape" && setMega(false)}
      >
        <div
          ref={bar}
          className={cn(
            "relative border-b text-ink transition-[background-color,border-color,color,box-shadow] duration-500",
            dark && "tone-dark",
            solid
              ? mega
                ? "border-line bg-bg"
                : "border-line bg-bg/95 shadow-[0_12px_32px_-18px_rgb(0_0_0/0.4)] md:bg-glass md:backdrop-blur-md"
              : "border-transparent",
          )}
        >
          <div
            className={cn(
              "container-x flex items-center justify-between gap-4 transition-[height] duration-500 ease-expo",
              scrolled && !open ? "h-(--header-h-compact)" : "h-(--header-h)",
            )}
          >
            <Link
              href={href(locale)}
              aria-label="Lex Resolvo"
              onClick={() => setOpen(false)}
              className="relative z-10 shrink-0 transition-opacity duration-300 hover:opacity-80"
            >
              <Logo
                className={cn(
                  "w-auto transition-[height] duration-500 ease-expo",
                  scrolled && !open ? "h-9 lg:h-[2.65rem]" : "h-11 lg:h-[3.35rem]",
                )}
              />
            </Link>

            <nav aria-label={labels.primary} className="hidden lg:block">
              <ul className="flex items-center gap-x-6 xl:gap-x-8">
                {items.map((item) => {
                  const active = isActive(item.path);
                  return (
                    <li
                      key={item.path}
                      onMouseEnter={item.mega ? openMega : undefined}
                      onMouseLeave={item.mega ? () => closeMega() : undefined}
                    >
                      <Link
                        href={href(locale, item.path)}
                        aria-current={active ? "page" : undefined}
                        aria-expanded={item.mega ? mega : undefined}
                        onFocus={item.mega ? openMega : () => setMega(false)}
                        onClick={() => setMega(false)}
                        className={cn(
                          "group relative block py-3 text-[0.82rem] font-medium tracking-[0.02em] transition-colors duration-300 lang-ar:text-[0.98rem]",
                          active ? "text-accent-ink" : "text-ink hover:text-accent-ink",
                        )}
                      >
                        {item.label}
                        <span
                          aria-hidden
                          className={cn(
                            "absolute inset-x-0 bottom-1.5 h-px origin-[0_50%] bg-accent transition-transform duration-500 ease-expo rtl:origin-[100%_50%]",
                            active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                          )}
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="relative z-10 flex items-center gap-2">
              <LanguageSwitch locale={locale} label={labels.language} />
              <ThemeToggle labels={{ toLight: labels.themeLight, toDark: labels.themeDark }} />
              <div className="ms-2 hidden xl:block">
                <ButtonLink href={href(locale, "/contact")} className="h-11 px-6" onClick={() => setMega(false)}>
                  {labels.consult}
                </ButtonLink>
              </div>
              <button
                ref={burger}
                type="button"
                aria-expanded={open}
                aria-controls="mobile-menu"
                onClick={() => setOpen((v) => !v)}
                className="relative ms-1 grid size-10 place-items-center rounded-full border border-line text-ink transition-colors hover:border-accent lg:hidden"
              >
                <span className="sr-only">{open ? labels.close : labels.menu}</span>
                <span aria-hidden className="relative block h-3 w-[1.15rem]">
                  <span className={cn("absolute inset-x-0 top-0 h-px bg-current transition-transform duration-500 ease-expo", open && "translate-y-[5.5px] rotate-45")} />
                  <span className={cn("absolute inset-x-0 bottom-0 h-px bg-current transition-transform duration-500 ease-expo", open && "-translate-y-[5.5px] -rotate-45")} />
                </span>
              </button>
            </div>
          </div>

          {/* reading progress */}
          <motion.span
            aria-hidden
            style={{ scaleX: scrollYProgress }}
            className={cn("absolute inset-x-0 -bottom-px h-px origin-[0_50%] bg-accent rtl:origin-[100%_50%]", !scrolled && "opacity-0")}
          />
        </div>

        {/* practice areas panel */}
        <AnimatePresence>
          {mega && (
            <motion.div
              key="mega"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.45, ease: EASE }}
              onMouseEnter={openMega}
              onMouseLeave={() => closeMega()}
              className="absolute inset-x-0 top-full hidden border-b border-line bg-bg shadow-soft lg:block"
            >
              <div className="container-x grid grid-cols-12 gap-10 py-10">
                <div className="col-span-3">
                  <p className="t-eyebrow">{items.find((i) => i.mega)?.label}</p>
                  <p className="mt-4 text-[0.95rem] leading-relaxed text-ink-soft">{labels.megaLead}</p>
                  <Link
                    href={href(locale, "/expertise")}
                    onClick={() => setMega(false)}
                    className="group mt-6 inline-flex items-center gap-2 text-[0.78rem] font-medium uppercase tracking-[0.16em] text-ink lang-ar:text-[0.95rem]"
                  >
                    <span className="link-underline pb-1">{labels.allAreas}</span>
                    <ArrowUpRight aria-hidden strokeWidth={1.6} className="size-4 text-accent-ink rtl:-scale-x-100" />
                  </Link>
                </div>
                <ul className="col-span-9 grid grid-flow-col grid-cols-3 grid-rows-7 gap-x-10">
                  {practice.map((area, i) => (
                    <motion.li
                      key={area.slug}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, ease: EASE, delay: 0.04 + i * 0.012 }}
                    >
                      <Link
                        href={href(locale, `/expertise/${area.slug}`)}
                        onClick={() => setMega(false)}
                        className="group flex items-baseline gap-3 border-b border-line py-2.5 text-[0.92rem] text-ink-soft transition-colors duration-300 hover:text-ink lang-ar:text-[1rem]"
                      >
                        <span className="t-num w-5 shrink-0 text-[0.8rem] text-accent-ink">{pad2(i + 1)}</span>
                        <span className="transition-transform duration-500 ease-expo group-hover:translate-x-1 rtl:group-hover:-translate-x-1">{area.title}</span>
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            ref={menu}
            id="mobile-menu"
            key="menu"
            role="dialog"
            aria-modal="true"
            aria-label={labels.menu}
            data-lenis-prevent
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.75, ease: [0.65, 0, 0.35, 1] }}
            className="surface-dark fixed inset-0 z-40 overflow-y-auto overscroll-contain lg:hidden"
          >
            <div aria-hidden className="lattice pointer-events-none absolute inset-0 opacity-[0.06]" />
            <div className="container-x relative flex min-h-full flex-col pb-10 pt-[calc(var(--header-h)+1.5rem)]">
              <nav aria-label={labels.primary}>
                <ul>
                  {[...items, ...extra].map((item, i) => (
                    <li key={item.path} className="overflow-hidden border-b border-line">
                      <motion.div
                        initial={{ y: "110%" }}
                        animate={{ y: 0 }}
                        transition={{ duration: 0.8, ease: EASE, delay: 0.18 + i * 0.045 }}
                      >
                        <Link
                          href={href(locale, item.path)}
                          onClick={() => setOpen(false)}
                          aria-current={isActive(item.path) ? "page" : undefined}
                          className={cn("flex items-baseline justify-between gap-4 py-3.5", isActive(item.path) && "text-accent-ink")}
                        >
                          <span className="font-display text-[1.85rem] leading-tight lang-ar:text-[1.9rem] lang-ar:font-semibold">{item.label}</span>
                          <span className="t-num text-sm text-muted">{pad2(i + 1)}</span>
                        </Link>
                      </motion.div>
                    </li>
                  ))}
                </ul>
              </nav>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: EASE, delay: 0.6 }}
                className="mt-8 flex flex-1 flex-col justify-end gap-7"
              >
                <ButtonLink href={href(locale, "/contact")} onClick={() => setOpen(false)} className="w-full">
                  {labels.consult}
                </ButtonLink>
                <div className="flex flex-col gap-3 text-[0.95rem] text-ink-soft">
                  <a href={`tel:${contact.phone}`} className="flex items-center gap-3">
                    <Phone aria-hidden strokeWidth={1.5} className="size-4 text-accent-ink" />
                    <bdi dir="ltr">{contact.phoneDisplay}</bdi>
                  </a>
                  <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3">
                    <WhatsAppIcon className="size-4 text-accent-ink" />
                    {labels.whatsapp}
                  </a>
                  <a href={`mailto:${contact.email}`} className="flex items-center gap-3">
                    <Mail aria-hidden strokeWidth={1.5} className="size-4 text-accent-ink" />
                    {contact.email}
                  </a>
                </div>
                <div className="flex items-center justify-between border-t border-line pt-5">
                  <LanguageSwitch locale={locale} label={labels.language} />
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
