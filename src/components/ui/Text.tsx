import type { CSSProperties, ReactNode } from "react";
import { cn, splitAccent } from "@/lib/utils";

/** Renders "… *accent* …" with the accent phrase in the identity's accent style. */
export function Accent({ text }: { text: string }) {
  return (
    <>
      {splitAccent(text).map((seg, i) =>
        seg.accent ? (
          <em key={i} className="accent-word">
            {seg.text}
          </em>
        ) : (
          <span key={i}>{seg.text}</span>
        ),
      )}
    </>
  );
}

type SplitProps = {
  text: string;
  /** "reveal": animates when its <Reveal variant="words"> parent enters the viewport.
   *  "enter": animates on page load (after the intro), staged by `delay` ms. */
  mode?: "reveal" | "enter";
  delay?: number;
};

/** Splits copy into masked words so each can rise into place. Whole words only — Arabic stays joined. */
export function SplitWords({ text, mode = "reveal", delay = 0 }: SplitProps) {
  const out: ReactNode[] = [];
  let i = 0;
  splitAccent(text).forEach((seg, s) => {
    seg.text.split(/(\s+)/).forEach((token, t) => {
      if (!token) return;
      if (/^\s+$/.test(token)) {
        out.push(" ");
        return;
      }
      const inner = (
        <span className={seg.accent ? "accent-word" : undefined} style={{ "--i": i } as CSSProperties}>
          {token}
        </span>
      );
      out.push(
        mode === "enter" ? (
          <span key={`${s}-${t}`} className="enter-word mask-line" style={{ "--d": delay } as CSSProperties}>
            {inner}
          </span>
        ) : (
          <span key={`${s}-${t}`} className="w mask-line">
            {inner}
          </span>
        ),
      );
      i += 1;
    });
  });
  return <>{out}</>;
}

/** Small label above a heading, with a short rule before it. */
export function Eyebrow({ children, className, center = false }: { children: ReactNode; className?: string; center?: boolean }) {
  return (
    <p className={cn("t-eyebrow flex items-center gap-3", center && "justify-center", className)}>
      <span aria-hidden className="h-[2px] w-7 shrink-0 rounded-full bg-accent" />
      <span>{children}</span>
    </p>
  );
}
