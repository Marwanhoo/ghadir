"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import type { MotionValue } from "motion/react";
import { animate, motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";

const format = new Intl.NumberFormat("en-US");
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

type CounterProps = {
  value: number;
  suffix?: string;
  /** seconds; defaults to a pace at which even small numbers visibly tick */
  duration?: number;
  /** ms to wait after it comes into view (use it to stagger a row of figures) */
  delay?: number;
  /** also wait for the first-visit intro curtain (for figures visible on load) */
  afterIntro?: boolean;
  className?: string;
};

/**
 * A figure that counts up from zero in front of the reader.
 * The server renders the final value (so it is correct without JavaScript); in the browser it is reset
 * to 0 before paint, and the count starts once the figure is properly inside the viewport.
 */
export function Counter({ value, suffix = "", duration, delay = 0, afterIntro = false, className }: CounterProps) {
  const wrap = useRef<HTMLSpanElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  const inView = useInView(wrap, { once: true, margin: "0px 0px -18% 0px", amount: 0.6 });
  const reduce = useReducedMotion();
  const final = format.format(value);

  useIsoLayoutEffect(() => {
    if (reduce || !num.current) return;
    num.current.textContent = "0";
  }, [reduce]);

  useEffect(() => {
    const node = num.current;
    if (!inView || !node || reduce) return;
    const intro = afterIntro && document.documentElement.dataset.intro === "play" ? 1750 : 0;
    const seconds = duration ?? (value >= 1000 ? 2.8 : value >= 40 ? 2.4 : 2);
    let controls: ReturnType<typeof animate> | undefined;
    const timer = setTimeout(() => {
      controls = animate(0, value, {
        duration: seconds,
        ease: [0.3, 0.6, 0.35, 1], // steady at first, then a soft landing — the ticking stays visible
        onUpdate: (latest) => {
          node.textContent = format.format(Math.round(latest));
        },
        onComplete: () => {
          node.textContent = final;
        },
      });
    }, delay + intro);
    return () => {
      clearTimeout(timer);
      controls?.stop();
    };
  }, [inView, value, duration, delay, afterIntro, reduce, final]);

  return (
    <span ref={wrap} className={className ?? "t-num inline-flex"} dir="ltr">
      <span ref={num} className="tabular-nums">
        {final}
      </span>
      {suffix && <span>{suffix}</span>}
    </span>
  );
}

function ScrubWord({ word, progress, start, end }: { word: string; progress: MotionValue<number>; start: number; end: number }) {
  const opacity = useTransform(progress, [start, end], [0.16, 1]);
  return (
    <motion.span className="scrub" style={{ opacity }}>
      {word}
    </motion.span>
  );
}

/** A statement whose words light up one by one as the reader scrolls through it. */
export function TextScrub({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.88", "end 0.5"] });
  const words = text.split(/\s+/);

  if (reduce) return <p className={className}>{text}</p>;

  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`}>
          <ScrubWord word={word} progress={scrollYProgress} start={i / words.length} end={Math.min(1, (i + 1.6) / words.length)} />
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}
