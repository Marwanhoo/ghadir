"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { Check, RotateCcw } from "lucide-react";
import type { IdentityId, LogoId } from "@/content/identities";
import { setIdentity, setLogo, useIdentity, useLogo } from "@/lib/studio-store";
import { cn } from "@/lib/utils";

/** "Use on the site" for a logo concept; shows a tick once it is the one in use. */
export function UseLogoButton({ id, labels, className }: { id: LogoId; labels: { use: string; inUse: string }; className?: string }) {
  const active = useLogo() === id;
  return (
    <button type="button" aria-pressed={active} onClick={() => setLogo(id)} className={cn("btn btn--plain btn--sm", active ? "btn--accent" : "btn--ghost", className)}>
      <span className="flex items-center gap-2">
        {active && <Check aria-hidden strokeWidth={3} className="size-3.5" />}
        {active ? labels.inUse : labels.use}
      </span>
    </button>
  );
}

/** "Apply to the site" for an identity direction. The new look spreads from the button. */
export function ApplyIdentityButton({ id, labels, className }: { id: IdentityId; labels: { apply: string; applied: string }; className?: string }) {
  const active = useIdentity() === id;
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={(e) => setIdentity(id, { x: e.clientX, y: e.clientY })}
      className={cn("btn btn--plain btn--sm", active ? "btn--accent" : "", className)}
    >
      <span className="flex items-center gap-2">
        {active && <Check aria-hidden strokeWidth={3} className="size-3.5" />}
        {active ? labels.applied : labels.apply}
      </span>
    </button>
  );
}

/**
 * A stage for an animated logo: plays the animation each time it scrolls into view, and again when
 * the replay button is pressed.
 */
export function LogoStage({ children, replayLabel, className }: { children: ReactNode; replayLabel: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setPlaying(entry.isIntersecting);
      },
      { threshold: 0.55 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={cn("group/stage relative", className)}>
      {/* remounting the content restarts its CSS animations */}
      <div key={run} className={cn("grid size-full place-items-center", playing && "lg-play")}>
        {children}
      </div>
      <button
        type="button"
        onClick={() => {
          setPlaying(true);
          setRun((n) => n + 1);
        }}
        className="absolute bottom-4 end-4 flex h-9 items-center gap-2 rounded-full bg-surface px-3.5 text-[0.78rem] font-semibold text-ink-soft opacity-0 shadow-[inset_0_0_0_1px_var(--line)] transition-opacity duration-300 hover:text-ink group-hover/stage:opacity-100 lang-ar:text-[0.86rem]"
      >
        <RotateCcw aria-hidden strokeWidth={2.2} className="size-3.5" />
        {replayLabel}
      </button>
    </div>
  );
}
