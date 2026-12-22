"use client";

import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { cn, pad2 } from "@/lib/utils";

type Chapter = { id: string; title: string };

/**
 * Layout for a long, chaptered page (the company profile): a contents rail that follows the reader on
 * desktop, and a slim "chapter 04 / 13" bar with a progress line on phones.
 */
export function ChapterShell({ chapters, contents, children }: { chapters: Chapter[]; contents: string; children: ReactNode }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const nodes = chapters.map((c) => document.getElementById(c.id)).filter((el): el is HTMLElement => !!el);
    if (!nodes.length || typeof IntersectionObserver === "undefined") return;
    // a chapter is "current" while it crosses a band in the upper half of the screen
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(nodes.indexOf(entry.target as HTMLElement));
        }
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, [chapters]);

  const total = chapters.length;

  return (
    <div className="relative">
      {/* phones: current chapter + progress */}
      <div className="sticky top-(--header-h-compact) z-20 border-b border-line bg-bg/95 lg:hidden">
        <div className="container-x flex items-center gap-3 py-3 text-[0.82rem]">
          <span className="t-num shrink-0 text-accent-ink" dir="ltr">
            {pad2(active + 1)} / {pad2(total)}
          </span>
          <span aria-hidden className="size-1 shrink-0 rotate-45 bg-accent/70" />
          <span className="truncate font-medium text-ink">{chapters[active]?.title}</span>
        </div>
        <span
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-px origin-[0_50%] bg-accent transition-transform duration-500 ease-expo rtl:origin-[100%_50%]"
          style={{ transform: `scaleX(${(active + 1) / total})` }}
        />
      </div>

      <div className="container-x grid gap-x-16 py-14 lg:grid-cols-[15rem_minmax(0,1fr)] lg:py-28">
        {/* desktop: contents rail */}
        <aside className="hidden lg:block">
          <nav aria-label={contents} className="sticky top-[calc(var(--header-h-compact)+2.5rem)]">
            <p className="t-label text-muted">{contents}</p>
            <ol className="mt-6 border-s border-line">
              {chapters.map((chapter, i) => {
                const on = i === active;
                return (
                  <li key={chapter.id}>
                    <a
                      href={`#${chapter.id}`}
                      aria-current={on ? "true" : undefined}
                      className={cn(
                        "-ms-px flex items-baseline gap-3 border-s py-[0.42rem] ps-5 text-[0.88rem] transition-colors duration-300 lang-ar:text-[0.95rem]",
                        on ? "border-accent text-ink" : "border-transparent text-muted hover:text-ink",
                      )}
                    >
                      <span className={cn("t-num w-5 shrink-0 text-[0.78rem]", on ? "text-accent-ink" : "")}>{pad2(i + 1)}</span>
                      {chapter.title}
                    </a>
                  </li>
                );
              })}
            </ol>
          </nav>
        </aside>

        <div className="min-w-0">{children}</div>
      </div>
    </div>
  );
}
