"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Pins its content while the sections that follow slide over it (sticky positioning — handled by the
 * compositor, so it costs nothing while scrolling). Content taller than the screen is allowed to
 * scroll to its end first, so nothing is ever cut off on small phones.
 */
export function CoverUnder({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const place = () => {
      const overflow = Math.max(0, el.offsetHeight - window.innerHeight);
      el.style.top = `${-overflow}px`;
      // scroll distance at which the content is pinned — the "recede" animation (.sd-cover) starts there
      el.style.setProperty("--cover-start", `${overflow}px`);
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(el);
    window.addEventListener("resize", place);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", place);
    };
  }, []);

  return (
    <div ref={ref} className={cn("sticky top-0", className)}>
      {children}
    </div>
  );
}

/**
 * Keeps its content (the footer) parked behind the page so the last section lifts away to reveal it.
 * Only when it fits on screen — a footer taller than the viewport scrolls normally.
 */
export function RevealUnder({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const place = () => {
      const fits = el.offsetHeight <= window.innerHeight;
      el.style.position = fits ? "sticky" : "relative";
      el.style.bottom = fits ? "0px" : "";
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(el);
    window.addEventListener("resize", place);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", place);
    };
  }, []);

  return (
    <div ref={ref} className={cn("relative z-0", className)}>
      {children}
    </div>
  );
}
