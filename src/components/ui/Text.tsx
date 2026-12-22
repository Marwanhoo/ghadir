import type { CSSProperties, ReactNode } from "react";
import { cn, splitAccent } from "@/lib/utils";

/** Renders "… *accent* …" with the accent phrase in the brand accent style. */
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
  startIndex?: number;
};

/** Splits copy into masked words so each can rise into place. Whole words only — Arabic stays joined. */
export function SplitWords({ text, mode = "reveal", delay = 0, startIndex = 0 }: SplitProps) {
  const out: ReactNode[] = [];
  let i = startIndex;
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

export const countWords = (text: string) => text.replace(/\*/g, "").trim().split(/\s+/).length;

export function Eyebrow({ children, className, line = true }: { children: ReactNode; className?: string; line?: boolean }) {
  return (
    <p className={cn("t-eyebrow flex items-center gap-4", className)}>
      {line && <span aria-hidden className="h-px w-10 shrink-0 bg-accent" />}
      <span>{children}</span>
    </p>
  );
}
