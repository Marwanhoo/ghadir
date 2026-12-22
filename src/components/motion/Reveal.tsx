"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties, ElementType, HTMLAttributes, ReactNode } from "react";

export type RevealVariant = "up" | "fade" | "scale" | "clip" | "arch" | "line" | "words";

type Props = Omit<HTMLAttributes<HTMLElement>, "children"> & {
  as?: keyof HTMLElementTagNameMap;
  variant?: RevealVariant;
  /** delay in ms */
  delay?: number;
  /** appear together with its siblings, as soon as their shared parent comes into view (for rails that scroll sideways) */
  group?: boolean;
  children?: ReactNode;
};

// One observer for the whole page. Each watched box can reveal one or more elements.
let observer: IntersectionObserver | null = null;
const targets = new WeakMap<Element, Set<HTMLElement>>();

function getObserver(): IntersectionObserver {
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          targets.get(entry.target)?.forEach((el) => {
            el.dataset.in = "";
          });
          targets.delete(entry.target);
          observer?.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.06 },
    );
  }
  return observer;
}

/**
 * Reveals its content when it scrolls into view. The motion itself lives in CSS
 * ([data-reveal] in globals.css), so server-rendered children stay server-rendered.
 */
export function Reveal({ as = "div", variant = "up", delay = 0, group = false, style, children, ...rest }: Props) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      el.dataset.in = "";
      return;
    }
    // A box that starts fully clipped (clip-path) or collapsed (scaleX(0)) has no visible area to
    // intersect, so for those variants we watch the parent box instead. The same goes for a group:
    // cards waiting off to the side of a rail should already be there when the visitor swipes to them.
    const viaParent = group || variant === "clip" || variant === "arch" || variant === "line";
    const watched: Element = viaParent && el.parentElement ? el.parentElement : el;
    const io = getObserver();
    const set = targets.get(watched) ?? new Set<HTMLElement>();
    set.add(el);
    targets.set(watched, set);
    io.observe(watched);
    return () => {
      const current = targets.get(watched);
      current?.delete(el);
      if (!current || current.size === 0) {
        targets.delete(watched);
        io.unobserve(watched);
      }
    };
  }, [variant, group]);

  const Tag = as as ElementType;
  return (
    <Tag
      {...rest}
      ref={ref}
      data-reveal={variant === "up" ? "" : variant}
      style={delay ? ({ ...style, "--rd": `${delay}ms` } as CSSProperties) : style}
    >
      {children}
    </Tag>
  );
}
