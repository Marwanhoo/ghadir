"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { PracticeIcon } from "@/components/ui/Icons";
import type { PracticeIconName } from "@/content/practice";
import { cn, pad2 } from "@/lib/utils";

export type PracticeRow = { slug: string; title: string; short: string; image: string; icon: PracticeIconName; href: string };

/**
 * The index of practice areas. On desktop pointers a photograph follows the cursor
 * and swaps as rows are hovered; on touch it is a clean, tappable list.
 */
export function PracticeIndex({ rows, columns = 2 }: { rows: PracticeRow[]; columns?: 1 | 2 }) {
  const [active, setActive] = useState<number | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 170, damping: 22, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 170, damping: 22, mass: 0.5 });

  return (
    <div
      className="relative"
      onMouseMove={(e) => {
        x.set(e.clientX);
        y.set(e.clientY);
      }}
      onMouseLeave={() => setActive(null)}
    >
      <ul className={cn("grid gap-x-14", columns === 2 && "lg:grid-cols-2")}>
        {rows.map((row, i) => (
          <Reveal as="li" key={row.slug} delay={(i % (columns === 2 ? 10 : 6)) * 45} className="border-b border-line first:border-t lg:[&:nth-child(2)]:border-t">
            <Link
              href={row.href}
              prefetch
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              className="group relative flex items-center gap-5 py-5 transition-colors duration-500 lg:py-6"
            >
              <span className="t-num w-7 shrink-0 text-[0.95rem] text-accent-ink">{pad2(i + 1)}</span>
              <span className="min-w-0 flex-1">
                <span className="t-h4 block text-ink transition-transform duration-500 ease-expo group-hover:translate-x-2 rtl:group-hover:-translate-x-2">
                  {row.title}
                </span>
                <span className="mt-1 block text-[0.9rem] leading-snug text-muted lg:max-h-0 lg:overflow-hidden lg:opacity-0 lg:transition-all lg:duration-500 lg:ease-expo lg:group-hover:max-h-16 lg:group-hover:opacity-100 lg:group-focus-visible:max-h-16 lg:group-focus-visible:opacity-100 lang-ar:text-[0.95rem]">
                  {row.short}
                </span>
              </span>
              <PracticeIcon name={row.icon} className="hidden size-6 shrink-0 text-muted transition-colors duration-500 group-hover:text-accent sm:block" />
              <span className="grid size-10 shrink-0 place-items-center rounded-full border border-line text-ink transition-colors duration-500 group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent">
                <ArrowUpRight aria-hidden strokeWidth={1.5} className="size-4 rtl:-scale-x-100" />
              </span>
            </Link>
          </Reveal>
        ))}
      </ul>

      {/* cursor-following preview (desktop pointers only) */}
      <motion.div aria-hidden style={{ x: sx, y: sy }} className="pointer-events-none fixed left-0 top-0 z-30 hidden pointer-fine:block">
        <motion.div
          initial={false}
          animate={{ opacity: active === null ? 0 : 1, scale: active === null ? 0.82 : 1 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="arch relative h-64 w-52 -translate-x-1/2 -translate-y-[112%] overflow-hidden border border-line bg-surface shadow-soft"
        >
          {rows.map((row, i) => (
            <Image
              key={row.slug}
              src={row.image}
              alt=""
              fill
              sizes="208px"
              className={cn("object-cover transition-[opacity,transform] duration-700 ease-expo", active === i ? "scale-100 opacity-100" : "scale-110 opacity-0")}
            />
          ))}
          <span className="absolute inset-0 bg-[#1f3d49]/20 mix-blend-multiply" />
        </motion.div>
      </motion.div>
    </div>
  );
}
