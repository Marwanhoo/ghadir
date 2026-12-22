"use client";

import { useRef } from "react";
import type { ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

/** An image wrapper that slides inside its frame as it crosses the viewport (frame must hide overflow). */
export function ParallaxFrame({ children, className, travel = 9 }: { children: ReactNode; className?: string; travel?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${travel}%`, `${travel}%`]);
  return (
    <div ref={ref} className={className}>
      <motion.div className="absolute inset-[-12%_0] will-change-transform" style={reduce ? undefined : { y }}>
        {children}
      </motion.div>
    </div>
  );
}
