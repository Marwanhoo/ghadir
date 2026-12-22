"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { animate, motion, useInView, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import type { MotionValue } from "motion/react";
import { cn } from "@/lib/utils";

const EXPO = [0.16, 1, 0.3, 1] as const;

/** Counts up from zero the first time it scrolls into view. The server renders the final figure. */
export function Counter({ value, suffix = "", className }: { value: number; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const controls = animate(0, value, {
      duration: 1.8,
      ease: EXPO,
      onUpdate: (v) => {
        el.textContent = `${Math.round(v)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, value, suffix]);

  return (
    <span ref={ref} className={className}>
      {value}
      {suffix}
    </span>
  );
}

/** Pulls its content a little towards the pointer — used on the main calls to action. */
export function Magnetic({ children, strength = 0.28, className }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });

  return (
    <motion.div
      ref={ref}
      style={{ x: sx, y: sy }}
      className={cn("inline-block", className)}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

function ScrubWord({ progress, range, children }: { progress: MotionValue<number>; range: [number, number]; children: ReactNode }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return <motion.span style={{ opacity }}>{children}</motion.span>;
}

/** A statement whose words light up one after another as the paragraph crosses the screen. */
export function ScrubText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.86", "end 0.5"] });
  const words = text.split(/\s+/);
  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => (
        <ScrubWord key={`${word}-${i}`} progress={scrollYProgress} range={[i / words.length, Math.min(1, (i + 1.6) / words.length)]}>
          {word}
          {i < words.length - 1 ? " " : ""}
        </ScrubWord>
      ))}
    </p>
  );
}

/**
 * Pins its section and moves the track sideways as the page scrolls. The section is as tall as the
 * distance the track has to travel, so vertical scrolling drives it one to one. In right-to-left pages
 * the track travels the other way.
 */
export function HScroll({ children, className, trackClassName, head }: { children: ReactNode; className?: string; trackClassName?: string; head?: ReactNode }) {
  const section = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const [rtl, setRtl] = useState(false);

  useLayoutEffect(() => {
    const el = track.current;
    if (!el) return;
    const measure = () => {
      setDistance(Math.max(0, el.scrollWidth - el.clientWidth));
      setRtl(getComputedStyle(el).direction === "rtl");
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, rtl ? distance : -distance]);

  return (
    <div ref={section} className={className} style={{ height: `calc(100svh + ${distance}px)` }}>
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-clip">
        {head}
        <div ref={track} className="overflow-visible">
          <motion.div style={{ x }} className={cn("flex w-max will-change-transform", trackClassName)}>
            {children}
          </motion.div>
        </div>
        <div className="container-x mt-10">
          <div className="h-[3px] overflow-hidden rounded-full bg-line">
            <motion.div style={{ scaleX: scrollYProgress }} className="h-full origin-[0_50%] rounded-full bg-accent rtl:origin-[100%_50%]" />
          </div>
        </div>
      </div>
    </div>
  );
}

/** Drifts its content vertically while it crosses the viewport. `amount` is the total travel in pixels. */
export function Parallax({ children, amount = 80, className, style }: { children: ReactNode; amount?: number; className?: string; style?: CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [amount / 2, -amount / 2]);
  return (
    <div ref={ref} className={className} style={style}>
      <motion.div style={{ y }} className="size-full will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

/**
 * A label that follows the pointer over anything marked with `data-cursor="…"` (picture cards, mostly).
 * Mounted once in the layout; it does nothing on touch screens.
 */
export function CursorLabel() {
  const [text, setText] = useState("");
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const sx = useSpring(x, { stiffness: 380, damping: 30, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 380, damping: 30, mass: 0.5 });

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const onMove = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const host = (e.target as Element | null)?.closest?.("[data-cursor]");
      setText(host?.getAttribute("data-cursor") ?? "");
    };
    const onLeave = () => setText("");
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [x, y]);

  return (
    <motion.div aria-hidden style={{ x: sx, y: sy }} className="no-print pointer-events-none fixed start-0 top-0 z-[90] rtl:start-auto rtl:left-0">
      <motion.span
        animate={{ scale: text ? 1 : 0, opacity: text ? 1 : 0 }}
        transition={{ duration: 0.35, ease: EXPO }}
        className="absolute left-0 top-0 grid h-[4.6rem] w-[4.6rem] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-accent text-center text-[0.74rem] font-semibold leading-tight text-on-accent shadow-lift lang-ar:text-[0.82rem]"
      >
        {text}
      </motion.span>
    </motion.div>
  );
}
