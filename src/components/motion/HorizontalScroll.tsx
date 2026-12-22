"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Desktop: the section pins while its track travels sideways with the scroll.
 * Smaller screens (or reduced motion): the same track becomes a swipeable, snapping rail.
 */
export function HorizontalScroll({ children, rtl = false, className }: { children: ReactNode; rtl?: boolean; className?: string }) {
  const outer = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const wide = window.matchMedia("(min-width: 1024px)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const measure = () => {
      const on = wide.matches && !reduce.matches;
      // the rail may have been swiped (or snapped) sideways before it becomes the pinned track
      if (on && el.parentElement) el.parentElement.scrollLeft = 0;
      setPinned(on);
      setDistance(on ? Math.max(0, el.scrollWidth - window.innerWidth) : 0);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: outer, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, (rtl ? 1 : -1) * distance]);
  const bar = useTransform(scrollYProgress, [0, 1], [0.04, 1]);

  return (
    <div ref={outer} className={cn("relative", className)} style={pinned ? { height: `calc(100vh + ${distance}px)` } : undefined}>
      <div
        className={cn(
          pinned
            ? "sticky top-0 flex h-screen flex-col justify-center overflow-hidden"
            : "no-scrollbar snap-x snap-mandatory scroll-px-(--gutter) overflow-x-auto overscroll-x-contain",
        )}
      >
        <motion.div ref={track} style={pinned ? { x } : undefined} className="flex w-max gap-4 px-(--gutter) lg:gap-6 lg:will-change-transform">
          {children}
        </motion.div>
        {pinned && (
          <div aria-hidden className="absolute inset-x-(--gutter) bottom-10 h-px bg-line">
            <motion.span style={{ scaleX: bar }} className="absolute inset-0 origin-[0_50%] bg-accent rtl:origin-[100%_50%]" />
          </div>
        )}
      </div>
    </div>
  );
}
