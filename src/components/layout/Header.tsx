"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { AnimatePresence, motion, useScroll } from "motion/react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { ButtonLink, TextLink } from "@/components/ui/Button";
import { DeptGlyph } from "@/components/ui/Icons";
import type { DeptGlyph as GlyphId } from "@/content/departments";
import { href, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { LanguageMenu } from "./LanguageMenu";

export type NavItem = { label: string; path: string; mega?: boolean; hash?: string };
export type NavDepartment = { slug: string; title: string; tagline: string; glyph: GlyphId; photo: string };

type Props = {
  locale: Locale;
  /** the logo is rendered on the server and handed in, so its artwork stays out of the client bundle */
  logo: ReactNode;
  items: NavItem[];
  departments: NavDepartment[];
  bookPath: string;
  servicesPath: string;
  labels: { primary: string; language: string; book: string; megaLead: string; allServices: string };
};

const EASE = [0.16, 1, 0.3, 1] as const;

export function Header({ locale, logo, items, departments, bookPath, servicesPath, labels }: Props) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [mega, setMega] = useState(false);
  const [preview, setPreview] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 12);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const openMega = () => {
    if (timer.current) clearTimeout(timer.current);
    setMega(true);
  };
  const closeMega = (delay = 160) => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setMega(false), delay);
  };

  const isActive = (item: NavItem) => {
    if (item.hash) return false;
    const target = href(locale, item.path);
    return item.path === "/" ? pathname === target : pathname === target || pathname.startsWith(`${target}/`);
  };
  const key = (item: NavItem) => `${item.path}${item.hash ?? ""}`;
  const activeKey = items.find(isActive);
  const pill = hovered ?? (activeKey ? key(activeKey) : null);

  return (
    <header className="no-print fixed inset-x-0 top-0 z-50" onKeyDown={(e) => e.key === "Escape" && setMega(false)}>
      <div
        className={cn(
          "relative transition-[background-color,box-shadow] duration-500",
          mega ? "bg-surface" : scrolled ? "bg-glass shadow-[0_1px_0_0_var(--line),0_18px_40px_-28px_rgb(var(--c-rule)/0.5)] backdrop-blur-xl" : "bg-transparent",
        )}
      >
        <div className={cn("container-x flex items-center justify-between gap-6 transition-[height] duration-500 ease-expo", scrolled ? "h-[4.25rem]" : "h-(--header-h)")}>
          <Link href={href(locale)} aria-label="Lex Resolvo" onClick={() => setMega(false)} className="lg-hover relative z-10 shrink-0 text-ink">
            {logo}
          </Link>

          <nav aria-label={labels.primary} className="rounded-full bg-surface/75 p-1.5 shadow-[inset_0_0_0_1px_var(--line)]">
            <ul className="flex items-center" onMouseLeave={() => setHovered(null)}>
              {items.map((item) => {
                const active = isActive(item);
                const id = key(item);
                return (
                  <li key={id} onMouseEnter={item.mega ? openMega : undefined} onMouseLeave={item.mega ? () => closeMega() : undefined}>
                    <Link
                      href={`${href(locale, item.path)}${item.hash ?? ""}`}
                      aria-current={active ? "page" : undefined}
                      aria-expanded={item.mega ? mega : undefined}
                      onMouseEnter={() => setHovered(id)}
                      onFocus={() => (item.mega ? openMega() : setMega(false))}
                      onClick={() => setMega(false)}
                      className="relative flex h-10 items-center gap-1.5 rounded-full px-4 text-[0.86rem] font-semibold text-ink transition-colors duration-300 lang-ar:text-[0.98rem]"
                    >
                      {pill === id && <motion.span layoutId="nav-pill" transition={{ duration: 0.45, ease: EASE }} className="absolute inset-0 rounded-full bg-tint" />}
                      <span className="relative">{item.label}</span>
                      {item.mega && <ChevronDown aria-hidden strokeWidth={2.2} className={cn("relative size-3.5 text-muted transition-transform duration-300", mega && "rotate-180")} />}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="relative z-10 flex items-center gap-2.5">
            <LanguageMenu locale={locale} label={labels.language} />
            <ButtonLink href={href(locale, bookPath)} size="sm" onClick={() => setMega(false)}>
              {labels.book}
            </ButtonLink>
          </div>
        </div>

        {/* reading progress */}
        <motion.span
          aria-hidden
          style={{ scaleX: scrollYProgress }}
          className={cn("absolute inset-x-0 -bottom-px h-[2px] origin-[0_50%] bg-accent transition-opacity duration-300 rtl:origin-[100%_50%]", !scrolled && "opacity-0")}
        />
      </div>

      {/* departments panel */}
      <AnimatePresence>
        {mega && (
          <motion.div
            key="mega"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.45, ease: EASE }}
            onMouseEnter={openMega}
            onMouseLeave={() => closeMega()}
            className="absolute inset-x-0 top-full bg-surface shadow-[0_40px_60px_-40px_rgb(var(--c-rule)/0.45)]"
          >
            <div className="container-x grid grid-cols-12 gap-10 pb-10 pt-4">
              <ul className="col-span-8 grid grid-cols-2 gap-x-6 gap-y-1">
                {departments.map((dept, i) => (
                  <motion.li key={dept.slug} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: EASE, delay: 0.03 + i * 0.03 }}>
                    <Link
                      href={href(locale, `${servicesPath}/${dept.slug}`)}
                      prefetch
                      onClick={() => setMega(false)}
                      onMouseEnter={() => setPreview(i)}
                      onFocus={() => setPreview(i)}
                      className="glyph-host group flex items-center gap-4 rounded-2xl p-3 transition-colors duration-300 hover:bg-sunken"
                    >
                      <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-tint">
                        <DeptGlyph name={dept.glyph} className="size-9" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[1.02rem] font-semibold text-ink">{dept.title}</span>
                        <span className="block truncate text-[0.86rem] text-muted">{dept.tagline}</span>
                      </span>
                      <ArrowUpRight
                        aria-hidden
                        strokeWidth={2}
                        className="size-4 shrink-0 text-accent opacity-0 transition-all duration-500 ease-expo group-hover:opacity-100 rtl:-scale-x-100"
                      />
                    </Link>
                  </motion.li>
                ))}
              </ul>

              <div className="col-span-4 flex flex-col">
                <div className="arch relative min-h-[17rem] flex-1 bg-sunken">
                  <AnimatePresence initial={false}>
                    <motion.div
                      key={departments[preview]?.slug}
                      initial={{ opacity: 0, scale: 1.08 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.7, ease: EASE }}
                      className="absolute inset-0"
                    >
                      {departments[preview] && <Image src={departments[preview].photo} alt="" fill sizes="28vw" className="object-cover" />}
                    </motion.div>
                  </AnimatePresence>
                </div>
                <div className="mt-5 flex items-center justify-between gap-4">
                  <p className="text-[0.92rem] text-ink-soft">{labels.megaLead}</p>
                  <TextLink href={href(locale, servicesPath)} onClick={() => setMega(false)}>
                    {labels.allServices}
                  </TextLink>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
