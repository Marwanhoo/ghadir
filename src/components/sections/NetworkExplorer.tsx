"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

export type NetworkItem = { slug: string; name: string; short: string; lead: string; hq: boolean; image: string; href: string };

type Props = {
  items: NetworkItem[];
  pins: Record<string, readonly [number, number]>;
  size: { width: number; height: number };
  labels: { hq: string; affiliate: string; view: string };
};

const EASE = [0.16, 1, 0.3, 1] as const;

function arc([x1, y1]: readonly [number, number], [x2, y2]: readonly [number, number]) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const lift = Math.min(150, Math.hypot(x2 - x1, y2 - y1) * 0.34) + 12;
  return `M${x1} ${y1}Q${mx} ${my - lift} ${x2} ${y2}`;
}

/** Jurisdiction list on one side, dotted map with animated routes from the UAE on the other. */
export function NetworkExplorer({ items, pins, size, labels }: Props) {
  const hq = items.find((i) => i.hq) ?? items[0];
  const [active, setActive] = useState(hq.slug);
  const current = items.find((i) => i.slug === active) ?? hq;
  const origin = pins[hq.slug];
  const [ax, ay] = pins[current.slug];

  return (
    <div className="grid gap-x-12 gap-y-12 lg:grid-cols-12 lg:items-center">
      <ul className="lg:col-span-5" onMouseLeave={() => setActive(hq.slug)}>
        {items.map((item, i) => {
          const on = item.slug === active;
          return (
            <Reveal as="li" key={item.slug} delay={i * 45} className="border-b border-line first:border-t">
              <Link
                href={item.href}
                prefetch
                onMouseEnter={() => setActive(item.slug)}
                onFocus={() => setActive(item.slug)}
                className="group flex items-center gap-4 py-4 lg:py-[1.05rem]"
              >
                <span
                  aria-hidden
                  className={cn("h-px shrink-0 bg-accent transition-[width] duration-500 ease-expo", on ? "w-8" : "w-0 group-hover:w-8")}
                />
                <span className={cn("t-h4 flex-1 transition-colors duration-300", on ? "text-ink" : "text-ink-soft")}>{item.name}</span>
                <span className={cn("t-label hidden transition-colors duration-300 sm:block", item.hq ? "text-accent" : "text-muted")}>
                  {item.hq ? labels.hq : labels.affiliate}
                </span>
                <ArrowUpRight
                  aria-hidden
                  strokeWidth={1.5}
                  className={cn("size-4 shrink-0 transition-all duration-500 ease-expo rtl:-scale-x-100", on ? "text-accent opacity-100" : "text-muted opacity-40")}
                />
              </Link>
            </Reveal>
          );
        })}
      </ul>

      <Reveal variant="fade" className="relative lg:col-span-7" dir="ltr">
        <div className="relative w-full" style={{ aspectRatio: `${size.width} / ${size.height}` }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- static vector artwork */}
          <img src="/images/network/map.svg" alt="" loading="lazy" className="absolute inset-0 size-full select-none" draggable={false} />

          <svg viewBox={`0 0 ${size.width} ${size.height}`} className="absolute inset-0 size-full overflow-visible" fill="none" aria-hidden>
            {items
              .filter((item) => !item.hq)
              .map((item, i) => {
                const on = item.slug === active;
                return (
                  <motion.path
                    key={item.slug}
                    d={arc(origin, pins[item.slug])}
                    stroke="#cdaa6d"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true, margin: "0px 0px -15% 0px" }}
                    transition={{ pathLength: { duration: 1.7, ease: EASE, delay: 0.25 + i * 0.12 }, opacity: { duration: 0.3, delay: 0.25 + i * 0.12 } }}
                    style={{ strokeWidth: on ? 2.2 : 1.1, strokeOpacity: on ? 1 : 0.38, transition: "stroke-width .4s, stroke-opacity .4s" }}
                  />
                );
              })}

            {items.map((item) => {
              const [x, y] = pins[item.slug];
              const on = item.slug === active;
              return (
                <g key={item.slug} onMouseEnter={() => setActive(item.slug)} className="cursor-pointer">
                  <circle cx={x} cy={y} r={18} fill="transparent" />
                  {(on || item.hq) && (
                    <circle cx={x} cy={y} r={7} stroke="#cdaa6d" strokeWidth={1} className="origin-center animate-pulse-ring [transform-box:fill-box]" />
                  )}
                  <circle cx={x} cy={y} r={on ? 6 : item.hq ? 5.5 : 4} fill={on || item.hq ? "#cdaa6d" : "#f3eee4"} style={{ transition: "r .4s" }} />
                  <circle cx={x} cy={y} r={on ? 2.2 : 1.4} fill="#0c1b23" />
                </g>
              );
            })}
          </svg>

          {/* floating label for the active jurisdiction */}
          <motion.div
            className="pointer-events-none absolute z-10"
            animate={{ left: `${(ax / size.width) * 100}%`, top: `${(ay / size.height) * 100}%` }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <span className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-accent/50 bg-[#0c1b23]/90 px-3.5 py-1.5 text-[0.78rem] font-medium text-[#f3eee4] backdrop-blur">
              {current.name}
            </span>
          </motion.div>
        </div>

        {/* detail card */}
        <div className="mt-8 flex min-h-[7.5rem] items-center gap-6" dir="auto">
          <div className="arch relative h-28 w-[4.5rem] shrink-0 border border-line bg-surface">
            <AnimatePresence initial={false}>
              <motion.div
                key={current.slug}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: EASE }}
                className="absolute inset-0"
              >
                <Image src={current.image} alt="" fill sizes="72px" className="object-cover" />
              </motion.div>
            </AnimatePresence>
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current.slug}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="min-w-0"
            >
              <p className="t-label text-accent">{current.hq ? labels.hq : labels.affiliate}</p>
              <p className="mt-2 max-w-md text-[1rem] leading-snug text-ink-soft">{current.lead}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </Reveal>
    </div>
  );
}
