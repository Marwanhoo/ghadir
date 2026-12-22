"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { CSSProperties } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { ArrowDown, ArrowUpRight, ChevronUp, Clock } from "lucide-react";
import { LocaleFlag } from "@/components/brand/Flags";
import { DeptGlyph } from "@/components/ui/Icons";
import { SplitWords } from "@/components/ui/Text";
import { isoOf, slotsFor, upcomingDays } from "@/content/booking";
import type { DeptGlyph as GlyphId } from "@/content/departments";
import { localeMeta, locales, type Locale } from "@/lib/i18n";
import { cn, stripAccent } from "@/lib/utils";

type Dept = { slug: string; title: string; glyph: GlyphId };

type Props = {
  locale: Locale;
  copy: { eyebrow: string; title: string; lead: string; scroll: string; next: string; speak: string; today: string };
  gate: { kicker: string; title: string; text: string };
  finder: { label: string; prefix: string; placeholder: string; unsure: string; book: string };
  departments: Dept[];
  /** the booking page, with locale */
  bookPath: string;
  /** the picture behind the central arch, and the four either side of it (outer left → outer right) */
  pictures: { centre: string; sides: [string, string, string, string] };
};

const EASE = [0.16, 1, 0.3, 1] as const;
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/* geometry of the arcade, in viewport units: the central arch and two on each side, stepping down */
const CENTRE = { width: 19, height: 44 };
const SIDES = [
  { left: 8, width: 13, height: 26, away: -30, delay: 760 },
  { left: 23, width: 15.5, height: 35, away: -20, delay: 640 },
  { left: 61.5, width: 15.5, height: 35, away: 20, delay: 640 },
  { left: 79, width: 13, height: 26, away: 30, delay: 760 },
];

/* The first free slot in the (sample) diary — computed once in the browser, so the server and the
   first client render agree on an empty chip. */
type Opening = { iso: string; time: string; today: boolean } | null;
let opening: Opening | undefined;
const readOpening = (): Opening => {
  if (opening === undefined) {
    const now = new Date();
    opening = null;
    for (const day of upcomingDays(now, 10)) {
      const slot = slotsFor(day, now).find((s) => !s.taken);
      if (slot) {
        opening = { iso: day.iso, time: slot.time, today: day.iso === isoOf(now) };
        break;
      }
    }
  }
  return opening;
};
const subscribeNever = () => () => {};

/**
 * The opening scene. Five arched windows stand in a row under the headline; scrolling walks the visitor
 * through the central one — its opening widens until the picture behind it fills the screen.
 */
export function Hero({ locale, copy, gate, finder, departments, bookPath, pictures }: Props) {
  const scene = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: scene, offset: ["start start", "end end"] });

  // 0 → 1 while the arch opens (first half of the scene)
  const open = useTransform(p, [0, 0.52], [0, 1], { ease: easeInOut });
  const clipPath = useTransform(open, (e) => {
    const side = ((100 - CENTRE.width) / 2) * (1 - e);
    const top = (100 - CENTRE.height) * (1 - e);
    const width = 100 - 2 * side;
    const round = (width / 2) * (1 - Math.min(1, Math.max(0, (e - 0.55) / 0.45)));
    return `inset(${top}% ${side}% 0% ${side}% round ${round}vw ${round}vw 0 0)`;
  });
  const pictureScale = useTransform(p, [0, 0.52, 1], [0.5, 1, 1.07], { ease: [easeInOut, (t: number) => t] });

  const copyOpacity = useTransform(p, [0, 0.14], [1, 0]);
  const copyY = useTransform(p, [0, 0.2], [0, -90]);
  const sideOpacity = useTransform(p, [0.03, 0.26], [1, 0]);
  const sideY = useTransform(p, [0, 0.3], ["0svh", "14svh"]);
  const finderOpacity = useTransform(p, [0, 0.09], [1, 0]);
  const finderY = useTransform(p, [0, 0.12], [0, 50]);
  const finderEvents = useTransform(p, (v) => (v > 0.07 ? "none" : "auto"));
  const scrim = useTransform(p, [0.36, 0.6], [0, 1]);
  const gateOpacity = useTransform(p, [0.5, 0.66], [0, 1]);
  const gateY = useTransform(p, [0.5, 0.7], [50, 0]);

  const slot = useSyncExternalStore(subscribeNever, readOpening, () => null);
  const weekday = slot ? new Intl.DateTimeFormat(localeMeta[locale].intl, { weekday: "long" }).format(new Date(`${slot.iso}T12:00:00`)) : "";

  return (
    <section ref={scene} className="relative h-[270svh]">
      <div className="sticky top-0 h-[100svh] overflow-clip">
        {/* soft light behind everything */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -start-[12%] top-[-18%] size-[52vw] animate-float-slow rounded-full bg-[radial-gradient(closest-side,var(--tint),transparent)] opacity-90" />
          <div className="absolute -end-[10%] top-[6%] size-[40vw] animate-float rounded-full bg-[radial-gradient(closest-side,var(--accent-soft),transparent)] opacity-80" />
          <div className="dot-grid absolute inset-0 opacity-50 [mask-image:linear-gradient(transparent,#000_40%,transparent_92%)]" />
        </div>

        {/* headline */}
        <motion.div style={{ opacity: copyOpacity, y: copyY }} className="container-x relative z-20 flex flex-col items-center pt-[calc(var(--header-h)+1.6rem)] text-center">
          <p className="enter t-eyebrow flex items-center gap-3" style={{ "--d": 100 } as CSSProperties}>
            <span aria-hidden className="size-1.5 rounded-full bg-accent" />
            {copy.eyebrow}
            <span aria-hidden className="size-1.5 rounded-full bg-accent" />
          </p>
          <h1 className="t-mega mt-4 whitespace-nowrap text-ink" style={{ "--chars": stripAccent(copy.title).length } as CSSProperties}>
            <SplitWords text={copy.title} mode="enter" delay={200} />
          </h1>
          <p className="enter t-lead mt-5 max-w-[34rem]" style={{ "--d": 620 } as CSSProperties}>
            {copy.lead}
          </p>
        </motion.div>

        {/* the four side arches */}
        {SIDES.map((arch, i) => (
          <SideArch key={arch.left} index={i} arch={arch} src={pictures.sides[i]} progress={p} opacity={sideOpacity} y={sideY}>
            {i === 1 && (
              <span className="chip absolute -top-4 start-1/2 z-10 -translate-x-1/2 animate-float shadow-soft rtl:translate-x-1/2">
                <span className="text-muted">{copy.speak}</span>
                <span className="flex gap-1.5">
                  {locales.map((l) => (
                    <LocaleFlag key={l} locale={l} />
                  ))}
                </span>
              </span>
            )}
            {i === 2 && (
              <span className="chip absolute -top-4 start-1/2 z-10 -translate-x-1/2 animate-float-slow shadow-soft rtl:translate-x-1/2">
                <Clock aria-hidden strokeWidth={2.2} className="size-3.5 text-accent" />
                <span className="text-muted">{copy.next}</span>
                <span className="min-w-[5.5rem] text-ink" suppressHydrationWarning>
                  {slot ? (
                    <>
                      {slot.today ? copy.today : weekday} · <bdi dir="ltr">{slot.time}</bdi>
                    </>
                  ) : (
                    <span className="inline-block h-2 w-20 animate-blink rounded-full bg-sunken align-middle" />
                  )}
                </span>
              </span>
            )}
          </SideArch>
        ))}

        {/* the central arch: a full-screen picture seen through an opening that widens with the scroll */}
        <div className="enter-arch absolute inset-0 z-10" style={{ "--d": 520 } as CSSProperties}>
          <motion.div style={{ clipPath }} className="absolute inset-0">
            <motion.div style={{ scale: pictureScale }} className="absolute inset-0 origin-[50%_100%] will-change-transform">
              <Image src={pictures.centre} alt="" fill priority sizes="100vw" className="object-cover" />
            </motion.div>
            <motion.div aria-hidden style={{ opacity: scrim }} className="absolute inset-0 bg-[linear-gradient(180deg,rgb(8_18_24/0.35),rgb(8_18_24/0.05)_32%,rgb(8_18_24/0.78))]" />
            <motion.div style={{ opacity: gateOpacity, y: gateY }} className="tone-photo absolute inset-x-0 bottom-0 pb-[12svh]">
              <div className="container-x">
                <p className="t-eyebrow flex items-center gap-3 !text-white">
                  <span aria-hidden className="h-[2px] w-7 rounded-full bg-white" />
                  {gate.kicker}
                </p>
                <h2 className="t-h1 mt-5 max-w-[18ch] text-white [&_.accent-word]:!text-white">
                  {gate.title.split(/(\*[^*]+\*)/g).map((part, i) =>
                    part.startsWith("*") ? (
                      <em key={i} className="accent-word">
                        {part.slice(1, -1)}
                      </em>
                    ) : (
                      <span key={i}>{part}</span>
                    ),
                  )}
                </h2>
                <p className="t-lead mt-6 max-w-xl !text-white/90">{gate.text}</p>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* the cue above the keystone */}
        <motion.p
          style={{ opacity: copyOpacity, bottom: `calc(${CENTRE.height}svh + 1.1rem)` }}
          className="enter-fade absolute inset-x-0 z-20 hidden justify-center text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-muted lang-ar:text-[0.86rem] [@media(min-height:46rem)]:flex"
        >
          <span className="flex items-center gap-2" style={{ "--d": 1500 } as CSSProperties}>
            {copy.scroll}
            <ArrowDown aria-hidden strokeWidth={2.4} className="size-3.5 animate-bounce text-accent" />
          </span>
        </motion.p>

        {/* "How can we help?" */}
        <motion.div style={{ opacity: finderOpacity, y: finderY, pointerEvents: finderEvents }} className="absolute inset-x-0 bottom-7 z-30 flex flex-col items-center gap-3 px-6">
          <div className="enter" style={{ "--d": 1150 } as CSSProperties}>
            <Finder labels={finder} departments={departments} bookPath={bookPath} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function SideArch({
  index,
  arch,
  src,
  progress,
  opacity,
  y,
  children,
}: {
  index: number;
  arch: (typeof SIDES)[number];
  src: string;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  opacity: ReturnType<typeof useTransform<number, number>>;
  y: ReturnType<typeof useTransform<number, string>>;
  children?: React.ReactNode;
}) {
  const x = useTransform(progress, [0, 0.3], ["0vw", `${arch.away}vw`]);
  return (
    <motion.div style={{ x, y, opacity, left: `${arch.left}vw`, width: `${arch.width}vw`, height: `${arch.height}svh` }} className="absolute bottom-0 z-[5]">
      {children}
      <div className="enter-arch size-full" style={{ "--d": arch.delay } as CSSProperties}>
        <div className="relative size-full overflow-hidden rounded-t-full shadow-lift">
          <Image src={src} alt="" fill sizes="24vw" priority={index === 1 || index === 2} className="ken-burns object-cover" />
          <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgb(8_18_24/0.28))]" />
        </div>
      </div>
    </motion.div>
  );
}

/** The bar along the bottom of the hero: pick a department, go straight to booking. */
function Finder({ labels, departments, bookPath }: { labels: Props["finder"]; departments: Dept[]; bookPath: string }) {
  const [open, setOpen] = useState(false);
  const [dept, setDept] = useState<Dept | null>(null);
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
    <div className="flex flex-col items-center gap-2.5">
      <div ref={box} className="relative flex h-[4.5rem] items-center gap-4 rounded-full bg-surface/95 ps-7 pe-2.5 shadow-lift backdrop-blur-md">
        <span className="t-label hidden text-accent xl:block">{labels.label}</span>
        <span aria-hidden className="hidden h-7 w-px bg-line-strong xl:block" />
        <span className="text-[1.02rem] font-medium text-ink-soft">{labels.prefix}</span>
        <button
          type="button"
          aria-haspopup="listbox"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="glyph-host flex h-12 min-w-[17rem] items-center justify-between gap-3 rounded-full bg-tint ps-2 pe-4 text-start text-[1.02rem] font-semibold text-ink transition-colors duration-300 hover:bg-accent-soft"
        >
          <span className="flex items-center gap-3">
            <span className="grid size-8 place-items-center rounded-full bg-surface">{dept ? <DeptGlyph name={dept.glyph} className="size-5" /> : <span className="size-2 animate-blink rounded-full bg-accent" />}</span>
            <span className={cn(!dept && "text-muted")}>{dept ? dept.title : labels.placeholder}</span>
          </span>
          <ChevronUp aria-hidden strokeWidth={2.2} className={cn("size-4 text-muted transition-transform duration-300", !open && "rotate-180")} />
        </button>
        <Link
          href={dept ? `${bookPath}?dept=${dept.slug}` : bookPath}
          className="group grid h-14 place-items-center rounded-full bg-brand px-7 text-[0.95rem] font-semibold text-on-brand transition-colors duration-500 hover:bg-accent hover:text-on-accent"
        >
          <span className="flex items-center gap-2.5">
            {labels.book}
            <ArrowUpRight aria-hidden strokeWidth={2.2} className="size-4 transition-transform duration-500 ease-expo group-hover:rotate-45 rtl:-scale-x-100 rtl:group-hover:-rotate-45" />
          </span>
        </Link>

        <AnimatePresence>
          {open && (
            <motion.ul
              role="listbox"
              data-lenis-prevent
              initial={{ opacity: 0, y: 12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="absolute bottom-[calc(100%+0.75rem)] start-1/2 z-40 grid w-[38rem] -translate-x-1/2 origin-bottom grid-cols-2 gap-1 rounded-[1.75rem] bg-surface p-2.5 shadow-lift rtl:translate-x-1/2"
            >
              {departments.map((item, i) => (
                <motion.li key={item.slug} role="none" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: EASE, delay: 0.02 * i }}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={dept?.slug === item.slug}
                    onClick={() => {
                      setDept(item);
                      setOpen(false);
                    }}
                    className={cn(
                      "glyph-host flex w-full items-center gap-3 rounded-2xl p-2.5 text-start text-[0.94rem] font-semibold text-ink transition-colors duration-200 hover:bg-tint",
                      dept?.slug === item.slug && "bg-tint",
                    )}
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-sunken">
                      <DeptGlyph name={item.glyph} className="size-6" />
                    </span>
                    {item.title}
                  </button>
                </motion.li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
      <Link href={`${bookPath}?unsure=1`} className="chip !h-8 bg-surface/90 !text-[0.8rem] backdrop-blur-md transition-colors duration-300 hover:!text-accent lang-ar:!text-[0.9rem]">
        {labels.unsure}
      </Link>
    </div>
  );
}
