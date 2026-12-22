"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll } from "motion/react";
import { ArrowLeft, ArrowRight, Plus, Quote } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { cn, pad2 } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1] as const;

/* ------------------------------------------------------------------ */
/*  Journey — numbered steps on a line that fills as you scroll        */
/* ------------------------------------------------------------------ */

export function Journey({ steps }: { steps: { title: string; body: string }[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.72", "end 0.62"] });

  return (
    <ol ref={ref} className="relative">
      <span aria-hidden className="absolute bottom-6 start-[1.4rem] top-6 w-px bg-line lg:start-[1.9rem]" />
      <motion.span
        aria-hidden
        style={{ scaleY: reduce ? 1 : scrollYProgress }}
        className="absolute bottom-6 start-[1.4rem] top-6 w-px origin-top bg-accent lg:start-[1.9rem]"
      />
      {steps.map((step, i) => (
        <Reveal as="li" key={step.title} delay={60} className="relative flex gap-6 pb-11 last:pb-0 lg:gap-10 lg:pb-14">
          <span className="t-num relative z-10 grid size-[2.8rem] shrink-0 place-items-center rounded-full border border-line-strong bg-bg text-[1rem] text-accent-ink lg:size-[3.8rem] lg:text-[1.25rem]">
            {pad2(i + 1)}
          </span>
          <div className="pt-1 lg:pt-3">
            <h3 className="t-h4 text-ink">{step.title}</h3>
            <p className="mt-3 max-w-xl text-[0.98rem] leading-relaxed text-ink-soft lang-ar:leading-loose">{step.body}</p>
          </div>
        </Reveal>
      ))}
    </ol>
  );
}

/* ------------------------------------------------------------------ */
/*  Reviews — native scroll-snap rail with controls and progress       */
/* ------------------------------------------------------------------ */

export type Review = { service: string; body: string; date: string };

export function ReviewsRail({ reviews, labels }: { reviews: Review[]; labels: { previous: string; next: string; client: string } }) {
  const rail = useRef<HTMLUListElement>(null);
  const [progress, setProgress] = useState(0);
  const [edges, setEdges] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = rail.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const pos = Math.abs(el.scrollLeft); // negative in RTL
    setProgress(max > 0 ? pos / max : 0);
    setEdges({ start: pos < 8, end: pos > max - 8 });
  }, []);

  useEffect(() => {
    update();
    const el = rail.current;
    if (!el) return;
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const step = (forward: boolean) => {
    const el = rail.current;
    if (!el) return;
    const card = el.querySelector("li");
    const width = (card?.getBoundingClientRect().width ?? el.clientWidth * 0.8) + 24;
    const rtl = getComputedStyle(el).direction === "rtl";
    el.scrollBy({ left: (forward ? 1 : -1) * (rtl ? -1 : 1) * width, behavior: "smooth" });
  };

  const btn =
    "grid size-12 place-items-center rounded-full border border-line-strong text-ink transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-on-accent disabled:pointer-events-none disabled:opacity-30";

  return (
    <div>
      <ul
        ref={rail}
        data-lenis-prevent-touch
        className="no-scrollbar -mx-(--gutter) flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-px-(--gutter) px-(--gutter) pb-2"
      >
        {reviews.map((review, i) => (
          <Reveal
            as="li"
            group
            key={`${review.date}-${i}`}
            delay={i * 90}
            className="flex w-[min(86vw,30rem)] shrink-0 snap-start flex-col rounded-[1.25rem] border border-line bg-surface p-7 shadow-soft lg:w-[32rem] lg:p-10"
          >
            <Quote aria-hidden strokeWidth={1} className="size-9 text-accent rtl:-scale-x-100" />
            <blockquote className="mt-6 flex-1 font-display text-[1.35rem] leading-[1.45] text-ink lg:text-[1.55rem] lang-ar:text-[1.4rem] lang-ar:leading-[1.8] lang-ar:font-medium">
              <p>{review.body}</p>
            </blockquote>
            <footer className="mt-8 border-t border-line pt-5">
              <p className="t-label text-accent-ink">{labels.client}</p>
              <p className="mt-2 text-[0.9rem] leading-snug text-ink-soft">{review.service}</p>
              <p className="mt-1 text-[0.8rem] text-muted">{review.date}</p>
            </footer>
          </Reveal>
        ))}
      </ul>

      <div className="mt-9 flex items-center gap-6">
        <div className="flex gap-2.5">
          <button type="button" className={btn} onClick={() => step(false)} disabled={edges.start} aria-label={labels.previous}>
            <ArrowLeft aria-hidden strokeWidth={1.5} className="size-4 rtl:-scale-x-100" />
          </button>
          <button type="button" className={btn} onClick={() => step(true)} disabled={edges.end} aria-label={labels.next}>
            <ArrowRight aria-hidden strokeWidth={1.5} className="size-4 rtl:-scale-x-100" />
          </button>
        </div>
        <div aria-hidden className="relative h-px flex-1 bg-line">
          <span
            className="absolute inset-y-0 start-0 w-full origin-[0_50%] bg-accent transition-transform duration-300 ease-out rtl:origin-[100%_50%]"
            style={{ transform: `scaleX(${Math.max(0.08, progress)})` }}
          />
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Accordion — one item open at a time                                */
/* ------------------------------------------------------------------ */

export function Accordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const id = useId();

  return (
    <ul className="border-t border-line-strong">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <Reveal as="li" key={item.q} delay={i * 40} className="border-b border-line">
            <h3>
              <button
                type="button"
                id={`${id}-q${i}`}
                aria-expanded={isOpen}
                aria-controls={`${id}-a${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex w-full items-center gap-5 py-6 text-start lg:py-7"
              >
                <span className="t-num w-7 shrink-0 text-[0.95rem] text-accent-ink">{pad2(i + 1)}</span>
                <span className={cn("t-h4 flex-1 transition-colors duration-300", isOpen ? "text-ink" : "text-ink-soft group-hover:text-ink")}>{item.q}</span>
                <span
                  className={cn(
                    "grid size-10 shrink-0 place-items-center rounded-full border transition-[transform,background-color,border-color,color] duration-500 ease-expo",
                    isOpen ? "rotate-45 border-accent bg-accent text-on-accent" : "border-line text-ink group-hover:border-accent",
                  )}
                >
                  <Plus aria-hidden strokeWidth={1.5} className="size-4" />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`${id}-a${i}`}
                  role="region"
                  aria-labelledby={`${id}-q${i}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.55, ease: EASE }}
                  className="overflow-hidden"
                >
                  <p className="max-w-3xl pb-8 ps-12 text-[1rem] leading-relaxed text-ink-soft lang-ar:leading-loose">{item.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </Reveal>
        );
      })}
    </ul>
  );
}
